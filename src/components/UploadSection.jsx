import { useState, useRef } from 'react';
import { Upload, Loader, AlertCircle, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { callEdgeFunction } from '../lib/api';

export default function UploadSection({ session, onUploadSuccess, credits }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = async (file) => {
    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a PDF or DOCX file');
      return;
    }

    // Check credits
    if (credits < 10) {
      setError('Insufficient credits. You need at least 10 credits to process a document.');
      return;
    }

    setError('');
    setUploading(true);

    try {
      // Upload file to storage
      const timestamp = Date.now();
      const fileName = `${session.user.id}/${timestamp}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Create document record
      const { data: docData, error: docError } = await supabase
        .from('documents')
        .insert({
          user_id: session.user.id,
          file_name: file.name,
          file_path: fileName,
          file_size: file.size,
          status: 'processing',
        })
        .select()
        .single();

      if (docError) throw docError;

      // Call edge function to process document
      try {
        await callEdgeFunction('process-document', {
          documentId: docData.id,
          filePath: fileName,
          fileName: file.name,
        });
      } catch (err) {
        console.error('Processing error:', err);
      }

      // Deduct credits
      await supabase.from('user_profiles').update({ credits: credits - 10 }).eq('id', session.user.id);

      onUploadSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-slate-400">Upload documents for AI-powered analysis and insights</p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
          dragging
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-slate-600 bg-slate-800/30 hover:border-slate-500'
        }`}
      >
        <div className="flex flex-col items-center">
          <div
            className={`p-4 rounded-xl mb-4 transition ${
              dragging
                ? 'bg-blue-500/20'
                : 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20'
            }`}
          >
            <Upload className="w-8 h-8 text-blue-400" />
          </div>

          <h3 className="text-xl font-semibold text-white mb-2">
            {uploading ? 'Processing...' : 'Upload Document'}
          </h3>
          <p className="text-slate-400 mb-4">
            Drag and drop your PDF or DOCX file here, or click to browse
          </p>

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium rounded-lg transition disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                Select File
              </>
            )}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            onChange={(e) => handleFileSelect(e.target.files[0])}
            className="hidden"
          />

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>Costs 10 credits per document</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
