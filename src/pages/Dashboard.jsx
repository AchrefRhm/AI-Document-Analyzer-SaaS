import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import DocumentList from '../components/DocumentList';
import UploadSection from '../components/UploadSection';
import ProfileMenu from '../components/ProfileMenu';
import CreditsDisplay from '../components/CreditsDisplay';
import { Upload, FileText, Zap } from 'lucide-react';

export default function Dashboard({ session }) {
  const [documents, setDocuments] = useState([]);
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    loadUserData();
    loadDocuments();
    subscribeToDocuments();
  }, [session]);

  const loadUserData = async () => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('credits')
      .eq('id', session.user.id)
      .maybeSingle();

    if (data) {
      setCredits(data.credits);
    }
  };

  const loadDocuments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (data) {
      setDocuments(data);
    }
    setLoading(false);
  };

  const subscribeToDocuments = () => {
    const subscription = supabase
      .channel(`documents:${session.user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'documents',
          filter: `user_id=eq.${session.user.id}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setDocuments((prev) => [payload.new, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setDocuments((prev) =>
              prev.map((doc) => (doc.id === payload.new.id ? payload.new : doc))
            );
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <nav className="sticky top-0 z-50 bg-slate-900/50 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-400 to-cyan-400 p-2 rounded-lg">
              <FileText className="w-5 h-5 text-slate-900" />
            </div>
            <h1 className="text-2xl font-bold text-white">DocAnalyze</h1>
          </div>

          <div className="flex items-center gap-4">
            <CreditsDisplay credits={credits} />
            <ProfileMenu session={session} />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UploadSection
          session={session}
          onUploadSuccess={() => {
            loadDocuments();
            loadUserData();
          }}
          credits={credits}
          setShowUploadModal={setShowUploadModal}
        />

        <DocumentList
          documents={documents}
          loading={loading}
          onDocumentSelect={setSelectedDoc}
          selectedDoc={selectedDoc}
        />
      </main>

      {selectedDoc && (
        <DocumentViewer doc={selectedDoc} onClose={() => setSelectedDoc(null)} />
      )}
    </div>
  );
}

function DocumentViewer({ doc, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-2xl border border-slate-700/50 max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <h2 className="text-xl font-bold text-white">{doc.file_name}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {doc.summary && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Summary</h3>
              <p className="text-slate-300 leading-relaxed">{doc.summary}</p>
            </div>
          )}

          {doc.extracted_content && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Content</h3>
              <div className="bg-slate-800/50 rounded-lg p-4 text-slate-300 text-sm leading-relaxed max-h-96 overflow-y-auto">
                {doc.extracted_content}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
