'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Clock, FileText, Upload } from 'lucide-react';
import ShareActions from './ShareActions';
import { formatTransferSize, readTransferResponse } from '../lib/transfer';

const MAX_FILE_BYTES = 25 * 1024 * 1024;

export default function TransferUpload() {
  const readyTitle = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const uploadLock = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [link, setLink] = useState('');

  useEffect(() => {
    if (link) readyTitle.current?.focus();
  }, [link]);

  function selectFile(files: FileList | null) {
    if (uploadLock.current || !files?.length) return;
    const candidate = files[0];
    if (files.length !== 1 || candidate.size > MAX_FILE_BYTES) {
      setError(files.length !== 1 ? 'Choose one file at a time.' : 'Choose a file up to 25 MB.');
      return;
    }
    setError('');
    setFile(candidate);
  }

  async function uploadFile() {
    if (!file || uploadLock.current) return;
    uploadLock.current = true;
    setBusy(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await readTransferResponse<{ shareUrl?: string }>(response);
      if (!data.shareUrl) throw new Error('The transfer service did not return a share link.');
      const shared = new URL(data.shareUrl, window.location.origin);
      if (!/^\/transfer\/[^/]+\/?$/.test(shared.pathname)) {
        throw new Error('The transfer service returned an invalid share link.');
      }
      setLink(new URL(shared.pathname + shared.search, window.location.origin).href);
    } catch (err) {
      setError(err instanceof TypeError ? 'Could not reach the transfer service. Try again.' :
        err instanceof Error ? err.message : 'Upload failed. Try again.');
    } finally {
      uploadLock.current = false;
      setBusy(false);
    }
  }

  if (link && file) {
    return (
      <section className="panel transfer-ready" aria-labelledby="share-title">
        <p className="eyebrow">Step 02</p>
        <h2 className="panel-title" id="share-title" ref={readyTitle} tabIndex={-1}>Your link is ready.</h2>
        <p className="file-name">{file.name} · {formatTransferSize(file.size)}</p>
        <p>Anyone with your link can download for 24 hours.</p>
        <ShareActions url={link} />
        <button className="text-button" type="button" onClick={() => {
          setLink('');
          setFile(null);
        }}>Send another file</button>
      </section>
    );
  }

  return (
    <section className="panel transfer-panel" aria-labelledby="upload-title">
      <div className="upload-heading">
        <p className="eyebrow">Step 01</p>
        <h2 id="upload-title">Add a file</h2>
      </div>
      <input
        ref={input}
        type="file"
        hidden
        onChange={(event) => {
          selectFile(event.currentTarget.files);
          event.currentTarget.value = '';
        }}
      />
      <div
        className="drop-target"
        data-dragging={dragging}
        onDragOver={(event) => {
          event.preventDefault();
          if (!busy) setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          selectFile(event.dataTransfer.files);
        }}
      >
        <span className="upload-mark" aria-hidden="true">
          {file ? <FileText /> : <ArrowUp />}
        </span>
        <h3 className="file-name">{file ? file.name : 'Drop a file here'}</h3>
        <p>{file ? formatTransferSize(file.size) : 'One file, up to 25 MB'}</p>
        {file ? (
          <div className="action-row">
            <button className="button primary" type="button" disabled={busy} onClick={uploadFile}>
              <Upload size={18} aria-hidden="true" /> {busy ? 'Uploading…' : 'Upload file'}
            </button>
            <button className="text-button" type="button" disabled={busy} onClick={() => input.current?.click()}>
              Change file
            </button>
          </div>
        ) : (
          <button className="button primary" type="button" onClick={() => input.current?.click()}>
            Choose a file
          </button>
        )}
      </div>
      {error && <p className="notice" role="alert">{error}</p>}
      <p className="panel-note"><Clock size={15} aria-hidden="true" /> Your download link expires after 24 hours.</p>
    </section>
  );
}
