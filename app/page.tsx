import Link from 'next/link';
import TransferUpload from '../components/TransferUpload';

export default function HomePage() {
  return (
    <div className="site-shell">
      <header className="site-nav">
        <Link className="brand" href="/">QuickShare <span>/</span></Link>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <Link href="/compressor">Compressor <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>
      <main>
        <div className="hero-grid">
          <section className="hero-message" aria-labelledby="hero-title">
            <p className="eyebrow">Link + QR file sharing</p>
            <h1 id="hero-title">Drop it.<br /><em>Send it.</em></h1>
            <p>Share a file with a link or QR code. No account required.</p>
          </section>
          <TransferUpload />
        </div>
        <ol id="how-it-works" className="steps" aria-label="How it works">
          <li><span aria-hidden="true">01</span> Choose a file</li>
          <li><span aria-hidden="true">02</span> Copy your link or QR</li>
          <li><span aria-hidden="true">03</span> Send it to anyone</li>
        </ol>
      </main>
    </div>
  );
}
