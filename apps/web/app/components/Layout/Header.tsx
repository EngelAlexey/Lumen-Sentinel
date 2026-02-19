import { Login } from '@app/components/Login/Login';
import testIds from '@app/utils/test-ids';
import Link from 'next/link';

const Header = () => (
  <>
    <header
      className="h-header z-40 w-full bg-black text-white border-b border-white/10"
      data-testid={testIds.LAYOUT.HEADER}
    >
      <div className="flex px-6 sm:px-14 h-header items-center gap-4 sm:gap-8 justify-between">
        <h2 className="flex-1 font-bold text-xl tracking-tighter">
          <Link href="/" className="hover:text-purple-400 transition-colors">
            LUMEN SENTINEL
          </Link>
        </h2>

        <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="/vault" className="hover:text-white transition-colors">
            Vault
          </Link>
          <Link href="/academy" className="hover:text-white transition-colors">
            Academy
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Login />
        </div>
      </div>
    </header>
  </>
);

export default Header;
