import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import ProgressBar from '../common/ProgressBar';
import api from '../../utils/api';

export default function ResumeUploader({ onUpload, onProgress, onError }) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  }, []);

  const handleFileInput = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) handleFile(selectedFile);
  };

  const handleFile = async (selectedFile) => {
    setFile(selectedFile);
    setUploading(true);
    setProgress(0);
    if (onProgress) onProgress(0);

    const formData = new FormData();
    formData.append('resume', selectedFile);

    try {
      const response = await api.post('/resume/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          // Scale it so 0-90 is the file upload, the rest is AI processing
          const p = Math.min(percentCompleted * 0.9, 90);
          setProgress(p);
          if (onProgress) onProgress(p);
        }
      });

      if (response.data.success) {
        setProgress(100);
        if (onProgress) onProgress(100);
        setTimeout(() => {
          setUploading(false);
          if (onUpload) onUpload(response.data.data);
        }, 500);
      }
    } catch (error) {
      console.error('Upload failed', error);
      setProgress(0);
      setUploading(false);
      setFile(null);
      if (onError) onError();
      alert('Upload failed. Please try again.');
    }
  };

  const removeFile = () => {
    setFile(null);
    setProgress(0);
    setUploading(false);
  };

  return (
    <div className="space-y-4">
      {!file ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer ${
            isDragging
              ? 'border-primary bg-primary-container/20 scale-[1.02]'
              : 'border-outline-variant hover:border-primary/50 hover:bg-surface-container-highest bg-surface-container-lowest'
          }`}
        >
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <motion.div
            animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <div className="p-4 rounded-2xl bg-primary-container text-on-primary-container mb-4 shadow-sm">
              <span className="material-symbols-outlined text-[40px]">cloud_upload</span>
            </div>
            <p className="font-headline-sm text-headline-sm text-on-surface mb-2">
              {isDragging ? 'Drop your resume here' : 'Upload your resume'}
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">
              Drag and drop or click to browse
            </p>
            <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
              Supports PDF, DOC, DOCX (Max 10MB)
            </p>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined text-[32px]">description</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-label-lg text-label-lg font-bold text-on-surface truncate">{file.name}</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            {!uploading && (
              <button
                onClick={removeFile}
                className="p-1.5 rounded-lg hover:bg-surface-container-highest text-on-surface-variant hover:text-error transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            )}
          </div>

          {uploading ? (
            <div className="mt-4">
              <ProgressBar value={Math.min(progress, 100)} color="gradient" size="md" />
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                {progress < 100 ? 'Uploading and parsing...' : 'Upload complete!'}
              </p>
            </div>
          ) : progress >= 100 ? (
            <div className="mt-4 flex items-center gap-2 text-tertiary font-label-md text-label-md">
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              <span className="font-bold">Resume uploaded and parsed successfully!</span>
            </div>
          ) : null}
        </motion.div>
      )}
    </div>
  );
}
