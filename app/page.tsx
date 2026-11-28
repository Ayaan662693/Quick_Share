import Link from 'next/link';
import { ArrowUpRight, Link2, Send } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import TransferUpload from '../components/TransferUpload';

export default function HomePage() {
  return (
    <div className="site-shell">
      <SiteHeader>
        <a className="nav-guide" href="#how-it-works">How it works</a>
        <Link className="nav-tool" href="/compressor">Compressor <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </SiteHeader>
      <main>
        <section className="hero-message" aria-labelledby="hero-title">
          <h1 id="hero-title">Send files. <em>Skip the fuss.</em></h1>
          <p>Share a file with a link or QR code. No account required.</p>
        </section>
        <div className="workspace">
          <TransferUpload />
          <aside id="how-it-works" className="guide" aria-labelledby="guide-title">
            <h2 id="guide-title">What happens next</h2>
            <ol start={2}>
              <li>
                <span className="guide-icon"><Link2 size={22} aria-hidden="true" /></span>
                <div>
                  <p className="eyebrow">Step 02</p>
                  <h3>Copy your link</h3>
                  <p>Or open a QR code to scan.</p>
                </div>
              </li>
              <li>
                <span className="guide-icon"><Send size={21} aria-hidden="true" /></span>
                <div>
                  <p className="eyebrow">Step 03</p>
                  <h3>Send it</h3>
                  <p>Anyone with the link can download.</p>
                </div>
              </li>
            </ol>
          </aside>
        </div>
      </main>
    </div>
  );
}
