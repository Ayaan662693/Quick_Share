'use client';

import { useState } from 'react';
import { Check, Copy, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function ShareActions({ url }: { url: string }) {
  const [copyMessage, setCopyMessage] = useState('');
  const [showQr, setShowQr] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyMessage('Link copied.');
    } catch {
      setCopyMessage('Select the link above to copy it manually.');
    }
  }

  return (
    <div className="share-actions">
      <label>
        <span>Share link</span>
        <input readOnly value={url} onFocus={(event) => event.currentTarget.select()} />
      </label>
      <div className="action-row">
        <button className="button primary" type="button" onClick={copyLink}>
          {copyMessage === 'Link copied.' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {copyMessage === 'Link copied.' ? 'Copied' : 'Copy link'}
        </button>
        <button className="button secondary" type="button" aria-expanded={showQr} onClick={() => setShowQr(!showQr)}>
          <QrCode size={18} aria-hidden="true" /> {showQr ? 'Hide QR code' : 'Show QR code'}
        </button>
      </div>
      {copyMessage && <p role="status">{copyMessage}</p>}
      {showQr && (
        <div className="qr-box">
          <QRCodeSVG value={url} size={164} marginSize={4} title="QR code for this transfer" />
          <p>Scan with your camera to open the transfer.</p>
        </div>
      )}
    </div>
  );
}
