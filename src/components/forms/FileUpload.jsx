// FILE: src/components/forms/FileUpload.jsx
import React, { useState, useRef } from 'react';
import { FiUploadCloud, FiX, FiImage } from 'react-icons/fi';

const FileUpload = ({
  label,
  accept = 'image/*',
  multiple = true,
  maxFiles = 10,
  maxSizeMB = 5,
  onFilesChange,
  error,
  className = '',
}) => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = (newFiles) => {
    const fileArray = Array.from(newFiles).slice(0, maxFiles - files.length);
    const validFiles = fileArray.filter(f => f.size <= maxSizeMB * 1024 * 1024);

    const updatedFiles = [...files, ...validFiles];
    setFiles(updatedFiles);

    // Generate previews
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviews(prev => [...prev, { name: file.name, url: e.target.result }]);
      };
      reader.readAsDataURL(file);
    });

    onFilesChange?.(updatedFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    const updatedPreviews = previews.filter((_, i) => i !== index);
    setFiles(updated);
    setPreviews(updatedPreviews);
    onFilesChange?.(updated);
  };

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-text-base mb-2">{label}</label>
      )}

      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
          dragOver
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50 hover:bg-surface'
        } ${error ? 'border-error' : ''}`}
      >
        <FiUploadCloud className="mx-auto mb-3 text-text-muted" size={36} />
        <p className="text-sm font-medium text-text-base mb-1">
          Drop files here or click to browse
        </p>
        <p className="text-xs text-text-muted">
          Max {maxSizeMB}MB per file • Up to {maxFiles} files
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {error && <p className="mt-1 text-xs text-error">{error}</p>}

      {/* Previews */}
      {previews.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mt-4">
          {previews.map((preview, idx) => (
            <div key={idx} className="relative group rounded-md overflow-hidden">
              <img
                src={preview.url}
                alt={preview.name}
                className="w-full h-20 object-cover"
              />
              <button
                onClick={(e) => { e.stopPropagation(); removeFile(idx); }}
                className="absolute top-1 right-1 bg-error text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiX size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
