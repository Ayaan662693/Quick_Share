'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Clock, Download, FileText } from 'lucide-react';
import ShareActions from '../../../components/ShareActions';
import { formatTransferSize, readTransferResponse } from '../../../lib/transfer';

type Transfer = {
  originalName: string;
  size: number;
  secondsRemaining: number;
  downloadUrl: string;
};

function formatRemaining(seconds: number) {
  if (seconds < 60) return 'less than a minute';
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export default function TransferPage() {
  const { id } = useParams<{ id: string }>();
  const [state, setState] = useState<{ id: string; transfer?: Transfer; error?: string }>();

  useEffect(() => {
    const request = new AbortController();

    async function loadTransfer() {
      try {
        const response = await fetch(`/api/transfer/${encodeURIComponent(id)}`, {
          signal: request.signal,
          cache: 'no-store',
        });
        const { transfer } = await readTransferResponse<{ transfer?: Transfer }>(response);
        if (!transfer?.downloadUrl) throw new Error('The transfer service did not return a download link.');
        const download = new URL(transfer.downloadUrl, window.location.origin);
        if (!['http:', 'https:'].includes(download.protocol)) throw new Error('The download link is invalid.');
        if (download.pathname.startsWith('/api/')) {
          transfer.downloadUrl = download.pathname + download.search;
        }
        if (!request.signal.aborted) setState({ id, transfer });
      } catch (err) {
        if (!request.signal.aborted) {
          setState({ id, error: err instanceof TypeError ? 'Could not reach the transfer service.' :
            err instanceof Error ? err.message : 'Could not load the transfer.' });
        }
      }
    }
    void loadTransfer();
    return () => request.abort();
  }, [id]);

  const current = state?.id === id ? state : undefined;

  return (
    <div className="site-shell narrow-shell">
      <header className="site-nav"><Link className="brand" href="/">QuickShare <span>/</span></Link></header>
      <main className="panel detail-panel">
        <p className="eyebrow">03 / Download</p>
        {!current ? (
          <h1 className="panel-title" role="status">Loading transfer…</h1>
        ) : current.transfer ? (
          <>
            <h1 className="panel-title">File incoming.</h1>
            <p className="file-name panel-note">
              <FileText size={20} aria-hidden="true" /> {current.transfer.originalName} · {formatTransferSize(current.transfer.size)}
            </p>
            <p className="panel-note">
              <Clock size={16} aria-hidden="true" /> Expires in {formatRemaining(current.transfer.secondsRemaining)}
            </p>
            <a className="button primary" href={current.transfer.downloadUrl}>
              <Download size={18} aria-hidden="true" /> Download file
            </a>
            <details className="reshare">
              <summary>Share this transfer</summary>
              <ShareActions key={id} url={new URL(`/transfer/${encodeURIComponent(id)}`, window.location.origin).href} />
            </details>
          </>
        ) : (
          <>
            <h1 className="panel-title">Transfer unavailable.</h1>
            <p className="notice" role="alert">{current.error}</p>
          </>
        )}
        <Link className="text-button" href="/">Send a file of your own <span aria-hidden="true">↗</span></Link>
      </main>
    </div>
  );
}
