'use client';

import React from 'react';
import {
  CompressionFormat,
  CompressionLevel,
  CompressionOptions,
} from '../types/compression';

interface CompressionControlsProps {
  options: CompressionOptions;
  onOptionsChange: (newOptions: CompressionOptions) => void;
  filesCount: number;
  isProcessing: boolean;
  onCompress: () => void;
  onClear: () => void;
  onCancel: () => void;
  hasErrors?: boolean;
  onRetry?: () => void;
}

export const CompressionControls: React.FC<CompressionControlsProps> = ({
  options,
  onOptionsChange,
  filesCount,
  isProcessing,
  onCompress,
  onClear,
  onCancel,
  hasErrors = false,
  onRetry,
}) => {
  const handleFormatChange = (format: CompressionFormat) => {
    onOptionsChange({
      ...options,
      format,
    });
  };

  const handleLevelChange = (level: CompressionLevel) => {
    onOptionsChange({
      ...options,
      level,
    });
  };

  const handleDuplicateToggle = (allowDuplicates: boolean) => {
    onOptionsChange({
      ...options,
      allowDuplicates,
    });
  };

  return (
    <div className="panel compressor-controls">
      <div className="options-grid">
        {/* Format Selector */}
        <div>
          <label className="eyebrow">
            Target Archive Format
          </label>
          <div className="option-buttons">
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleFormatChange('auto')}
              className="button secondary"
              aria-pressed={options.format === 'auto'}
            >
              Auto (Smart)
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleFormatChange('zip')}
              className="button secondary"
              aria-pressed={options.format === 'zip'}
            >
              ZIP Archive
            </button>

            <button
              type="button"
              disabled={isProcessing || filesCount > 1}
              onClick={() => handleFormatChange('gzip')}
              title={
                filesCount > 1
                  ? 'GZIP is for single files only. Multi-file archives use ZIP.'
                  : 'Compress single file with GZIP (.gz)'
              }
              className="button secondary"
              aria-pressed={options.format === 'gzip'}
            >
              GZIP (.gz)
            </button>
          </div>

          <p className="muted">
            {options.format === 'auto' &&
              'Auto chooses GZIP for single text files (TXT, JSON, CSV) and ZIP for multiple files or binaries.'}
            {options.format === 'zip' &&
              'Standard universally compatible ZIP archive with DEFLATE compression.'}
            {options.format === 'gzip' &&
              'Standard RFC 1952 GZIP stream (single file only). Decompressible via gunzip.'}
          </p>
        </div>

        {/* Level Selector */}
        <div>
          <label className="eyebrow">
            Compression Level
          </label>
          <div className="option-buttons">
            {(
              [
                { id: 'fast', label: 'Fast', desc: 'Level 1: Quick speed' },
                { id: 'balanced', label: 'Balanced', desc: 'Level 6: Recommended' },
                { id: 'maximum', label: 'Maximum', desc: 'Level 9: High ratio' },
              ] as const
            ).map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                disabled={isProcessing}
                onClick={() => handleLevelChange(lvl.id)}
                className="button secondary"
                aria-pressed={options.level === lvl.id}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          <p className="muted">
            {options.level === 'fast' && 'Optimized for speed. Lower CPU load.'}
            {options.level === 'balanced' &&
              'Default standard compression. Optimal size-to-time ratio.'}
            {options.level === 'maximum' &&
              'Best compression ratio for text and logs. Uses more CPU.'}
          </p>
        </div>
      </div>

      {/* Duplicate files option */}
      <div className="compressor-setting">
        <label className="action-row">
          <input
            type="checkbox"
            checked={!!options.allowDuplicates}
            disabled={isProcessing}
            onChange={(e) => handleDuplicateToggle(e.target.checked)}

          />
          <span>
            Allow duplicate file entries (auto-renames safely as &quot;name (1).ext&quot;)
          </span>
        </label>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="compressor-setting action-row">
        <button
          type="button"
          disabled={isProcessing || filesCount === 0}
          onClick={onClear}
          className="button secondary"
        >
          Clear Files
        </button>

        <div className="action-row">
          {isProcessing ? (
            <button
              type="button"
              onClick={onCancel}
              className="button secondary"
            >
              <svg className="icon-small" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z"
                  clipRule="evenodd"
                />
              </svg>
              Cancel Compression
            </button>
          ) : hasErrors && onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="button secondary"
            >
              <svg className="icon-small" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Retry Failed Jobs
            </button>
          ) : (
            <button
              type="button"
              disabled={filesCount === 0}
              onClick={onCompress}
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
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
              Compress {filesCount > 1 ? `${filesCount} Files` : 'File'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompressionControls;
