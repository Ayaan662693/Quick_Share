'use client';

import React, { useRef, useState } from 'react';
import { CompressionLimits } from '../types/compression';
import { formatBytes } from '../lib/file-utils';

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
  limits: CompressionLimits;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  onFilesSelected,
  disabled = false,
  limits,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(Array.from(e.target.files));
      e.target.value = ''; // Reset input to allow selecting same files if desired
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload files for local client-side compression"
        aria-disabled={disabled}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={handleKeyDown}
        className="drop-target compressor-drop"
        data-dragging={isDragOver}
      >
        {/* Hidden Native File Input */}
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden

          disabled={disabled}
          onChange={handleFileInputChange}
          aria-hidden="true"
        />

        {/* Upload Icon */}
        <div className="upload-mark">
          <svg

            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </div>

        {/* Dropzone Headline */}
        <h3>
          {isDragOver ? 'Drop files here to compress' : 'Drag & drop files here, or browse'}
        </h3>

        {/* Limit Specifications */}
        <p>
          Supports any documents, images, and text. Up to {limits.maxFiles} files,{' '}
          {formatBytes(limits.maxIndividualSize)} per file (max{' '}
          {formatBytes(limits.maxTotalSize)} batch).
        </p>

        {/* Select Button */}
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          className="button primary"
        >
          Choose Files
        </button>

        {/* Privacy Assurance Pill */}
        <div className="privacy-note">
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z"
              clipRule="evenodd"
            />
          </svg>
          <span>Files are processed locally in your browser and are not uploaded.</span>
        </div>
      </div>
    </div>
  );
};
export default FileDropzone;
