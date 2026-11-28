'use client';

import React from 'react';
import { FileEntry } from '../types/compression';
import { formatBytes } from '../lib/file-utils';

interface FileListProps {
  files: FileEntry[];
  onRemoveFile: (id: string) => void;
  disabled?: boolean;
}

export const FileList: React.FC<FileListProps> = ({
  files,
  onRemoveFile,
  disabled = false,
}) => {
  if (files.length === 0) {
    return null;
  }

  const totalOriginalBytes = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <div className="panel compressor-files">
      {/* List Header */}
      <div className="compressor-file-header">
        <div>
          <h4>
            Selected Files ({files.length})
          </h4>
          <p className="muted">
            Total raw size: {formatBytes(totalOriginalBytes)}
          </p>
        </div>
      </div>

      {/* File Entries */}
      <div className="file-list-scroll">
        {files.map((fileEntry) => {
          const {
            id,
            name,
            sanitizedName,
            size,
            type,
            status,
            compressedSize,
            savedBytes,
            compressionRatio,
            error,
            isAlreadyCompressed,
          } = fileEntry;

          const isRenamed = sanitizedName && sanitizedName !== name;

          return (
            <div
              key={id}
              className="compressor-file"
            >
              {/* Left Column: File Info */}
              <div className="action-row file-info">
                {/* File Icon */}
                <div className="file-type">
                  {name.split('.').pop()?.slice(0, 3) || 'FILE'}
                </div>

                <div className="file-info">
                  <div className="action-row">
                    <p
                      className="file-name"
                      title={name}
                    >
                      {name}
                    </p>

                    {isRenamed && (
                      <span className="tag">
                        Renamed as {sanitizedName}
                      </span>
                    )}

                    {isAlreadyCompressed && (
                      <span
                        className="tag"
                        title="This format (e.g. JPG, PNG, PDF, MP4) is already compressed. DEFLATE/GZIP may not significantly decrease size."
                      >
                        <svg
                          className="icon-small"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Pre-compressed
                      </span>
                    )}
                  </div>

                  <div className="file-meta">
                    <span>{formatBytes(size)}</span>
                    <span>•</span>
                    <span className="file-name">
                      {type || 'Unknown Type'}
                    </span>

                    {/* Compression Results */}
                    {status === 'completed' && compressedSize !== undefined && (
                      <>
                        <span>•</span>
                        <span className="good">
                          {formatBytes(compressedSize)}
                        </span>
                        {compressionRatio !== undefined && (
                          <span
                            className={compressionRatio > 0 ? "tag good" : "tag"}
                          >
                            {compressionRatio > 0
                              ? `-${compressionRatio.toFixed(1)}%`
                              : '+0.0%'}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  {/* Error State */}
                  {status === 'error' && error && (
                    <p className="field-error">
                      Error: {error}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Status & Remove Button */}
              <div className="action-row">
                {/* Status Indicator */}
                <div>
                  {status === 'idle' && (
                    <span className="muted">
                      Ready
                    </span>
                  )}
                  {status === 'reading' && (
                    <span className="muted">
                      <span />
                      Reading
                    </span>
                  )}
                  {status === 'compressing' && (
                    <span className="muted">
                      <span />
                      Compressing
                    </span>
                  )}
                  {status === 'completed' && (
                    <span className="good action-row">
                      <svg
                        className="icon-small"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Completed
                    </span>
                  )}
                  {status === 'error' && (
                    <span className="field-error">
                      Failed
                    </span>
                  )}
                </div>

                {/* Remove File Button */}
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onRemoveFile(id)}
                  aria-label={`Remove file ${name}`}
                  className="button secondary"
                >
                  <svg
                    className="icon-small"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FileList;
