import Link from 'next/link';
import { Shield, Lock, BookOpen, Activity } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black -z-10" />

        <div className="animate-fade-in-up space-y-6 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            LUMEN SENTINEL
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
            The ultimate fail-safe for your digital legacy. <br />
            <span className="text-purple-400">
              Zero-knowledge encryption
            </span>{' '}
            meets <span className="text-purple-400">dead man's switch</span>{' '}
            protocol.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link
              href="/vault"
              className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Lock className="w-5 h-5" />
              Access Vault
            </Link>
            <Link
              href="/academy"
              className="px-8 py-4 border border-white/20 bg-white/5 backdrop-blur-sm text-white font-bold rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              Enter Academy
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 rounded-2xl bg-black border border-white/10 hover:border-purple-500/50 transition-colors group">
            <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 text-purple-400 group-hover:text-purple-300">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Zero-Knowledge</h3>
            <p className="text-gray-400 leading-relaxed">
              We never see your encryption keys. Your data is encrypted in your
              browser before it ever touches our servers.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl bg-black border border-white/10 hover:border-purple-500/50 transition-colors group">
            <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 text-purple-400 group-hover:text-purple-300">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Sentinel Protocol</h3>
            <p className="text-gray-400 leading-relaxed">
              If you don't check in, our automated system triggers the release
              protocol to securely clear or transfer your data.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 rounded-2xl bg-black border border-white/10 hover:border-purple-500/50 transition-colors group">
            <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 text-purple-400 group-hover:text-purple-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Lumen Academy</h3>
            <p className="text-gray-400 leading-relaxed">
              Master cybersecurity and privacy. Learn how to protect your
              digital footprint in an increasingly surveillance-heavy world.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-600 text-sm border-t border-white/5">
        <p>
          &copy; {new Date().getFullYear()} Lumen Sentinel. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
