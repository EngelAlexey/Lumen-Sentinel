import testIds from '@app/utils/test-ids';
import Link from 'next/link';

const Footer = () => (
  <footer
    className="w-full bg-black text-white border-t border-white/10"
    data-testid={testIds.LAYOUT.FOOTER}
  >
    <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <h3 className="text-lg font-bold tracking-tighter mb-2">
          LUMEN SENTINEL
        </h3>
        <p className="text-sm text-gray-500 max-w-xs">
          Secure your digital legacy with zero-knowledge encryption and
          autonomous release protocols.
        </p>
      </div>

      <nav className="flex gap-8 text-sm text-gray-400">
        <Link href="/vault" className="hover:text-white transition-colors">
          Vault
        </Link>
        <Link href="/academy" className="hover:text-white transition-colors">
          Academy
        </Link>
        <Link href="/terms" className="hover:text-white transition-colors">
          Terms
        </Link>
        <Link href="/privacy" className="hover:text-white transition-colors">
          Privacy
        </Link>
      </nav>

      <div className="text-xs text-center md:text-right text-gray-600">
        <p>© {new Date().getFullYear()} Lumen Sentinel.</p>
        <p>All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
