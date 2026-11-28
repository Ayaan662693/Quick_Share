'use client';

import React from 'react';
import { CompressionJobResult, CompressionProgressPayload } from '../types/compression';
import { formatBytes } from '../lib/file-utils';

interface CompressionProgressProps {
  isProcessing: boolean;
  progress: CompressionProgressPayload | null;
  result: CompressionJobResult | null;
  error: string | null;
  onDownload: () => void;
}

export const CompressionProgress: React.FC<CompressionProgressProps> = ({
  isProcessing,
  progress,
  result,
  error,
  onDownload,
}) => {
  if (!isProcessing && !result && !error) {
    return null;
  }

  return (
    <div className="compression-feedback">
      {/* 1. Error Banner */}
      {error && (
        <div
          role="alert"
          className="notice action-row"
        >
          <svg
            className="icon-small"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <h5>
              Compression Encountered an Issue
            </h5>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* 2. Active Processing State with Progress Bar */}
      {isProcessing && progress && (
        <div className="panel">
          <div className="action-row compressor-result-line">
            <span>
              <span />
              Compressing...
            </span>
            <span className="muted">
              {progress.percentage}%
            </span>
          </div>

          {/* Accessible Animated Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={progress.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            className="progress-track"
          >
            <div
              className="progress-fill"
              style={{ width: `${Math.min(100, Math.max(0, progress.percentage))}%` }}
            />
          </div>

          <div className="action-row compressor-result-line muted">
            <span className="file-name">
              Current: <span className="file-name">{progress.currentFileName}</span>
            </span>
            <span>
              {progress.filesProcessed} of {progress.totalFiles} files
            </span>
          </div>
        </div>
      )}

      {/* 3. Compression Result Banner with Download CTA */}
      {result && (
        <div className="panel">
          <div className="compressor-result-line action-row">
            <div>
              <div className="action-row">
                <div className="good">
                  <svg className="icon-small" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4>
                  Compression Complete!
                </h4>
              </div>
              <p className="muted">
                Ready for download as{' '}
                <span className="file-name">{result.outputName}</span> (
                {formatBytes(result.compressedTotalSize)})
              </p>
            </div>

            {/* Download Button */}
            <button
              type="button"
              onClick={onDownload}
              className="button primary"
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
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Compressed File
            </button>
          </div>

          {/* Compression Stats Grid */}
          <div className="result-stats">
            <div>
              <span className="muted">Original Size</span>
              <span>
                {formatBytes(result.originalTotalSize)}
              </span>
            </div>
            <div>
              <span className="muted">Compressed Size</span>
              <span>
                {formatBytes(result.compressedTotalSize)}
              </span>
            </div>
            <div>
              <span className="muted">Space Saved</span>
              <span>
                {formatBytes(result.totalSavedBytes)}
              </span>
            </div>
            <div>
              <span className="muted">Reduction</span>
              <span>
                {result.totalPercentSaved > 0
                  ? `${result.totalPercentSaved.toFixed(1)}%`
                  : '0% (Pre-compressed)'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompressionProgress;
