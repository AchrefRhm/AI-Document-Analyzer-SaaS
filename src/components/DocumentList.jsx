import { FileText, Eye, Trash2, Download, Clock, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useState } from 'react';

export default function DocumentList({ documents, loading, onDocumentSelect, selectedDoc }) {
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (docId) => {
    setDeleting(docId);
    const { error } = await supabase.from('documents').delete().eq('id', docId);
    if (!error) {
      onDocumentSelect(null);
    }
    setDeleting(null);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 animate-pulse"
          >
            <div className="h-6 bg-slate-700 rounded mb-4"></div>
            <div className="h-4 bg-slate-700 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="mt-12 text-center">
        <div className="inline-block bg-gradient-to-br from-blue-400/20 to-cyan-400/20 p-8 rounded-2xl border border-slate-700/50">
          <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold text-slate-300 mb-2">No documents yet</h3>
          <p className="text-slate-400">Upload your first document to get started with AI analysis</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-white mb-6">Your Documents</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="group bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-400 to-cyan-400 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <h3 className="font-semibold text-white truncate">{doc.file_name}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                    <Clock className="w-3 h-3" />
                    {formatDate(doc.created_at)}
                  </div>
                </div>
              </div>
            </div>

            {doc.status === 'processing' && (
              <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-3 mb-4 flex items-center gap-2 text-blue-300 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                Processing...
              </div>
            )}

            {doc.status === 'completed' && (
              <div className="space-y-3 mb-4">
                <div className="bg-slate-700/30 rounded-lg p-3">
                  <p className="text-xs text-slate-400 font-medium mb-1">Summary</p>
                  <p className="text-sm text-slate-300 line-clamp-2">{doc.summary}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-400">
                  <Zap className="w-3 h-3" />
                  Analysis complete
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => onDocumentSelect(doc)}
                className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white text-sm font-medium py-2 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                View
              </button>
              <button
                onClick={() => handleDelete(doc.id)}
                disabled={deleting === doc.id}
                className="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg transition disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
