import { Link } from 'react-router-dom';
import { 
  ShieldCheckIcon, 
  LockClosedIcon, 
  KeyIcon,
  DocumentCheckIcon,
  ChartBarIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-black/20 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <ShieldCheckIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ZK-KYC</span>
            </div>
            
            <div className="flex items-center gap-4">
              <Link
                to="/auth"
                className="px-6 py-2 text-white hover:text-blue-300 transition font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/auth"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-semibold shadow-lg"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-blue-300 text-sm font-medium">Powered by Zero-Knowledge Proofs</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Privacy-Preserving
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                KYC Verification
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Verify your identity without revealing personal data. Built on cryptographic proofs 
              and blockchain technology for maximum privacy and security.
            </p>
            
            <div className="flex gap-4 justify-center">
              <Link
                to="/auth"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition font-semibold shadow-2xl text-lg"
              >
                Start Verification
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-white/10 backdrop-blur text-white rounded-xl hover:bg-white/20 transition font-semibold border border-white/20"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold text-white mb-2">256-bit</div>
              <div className="text-gray-400">AES-GCM Encryption</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <div className="text-gray-400">Privacy Guaranteed</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold text-white mb-2">Instant</div>
              <div className="text-gray-400">Proof Generation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Advanced Cryptographic Features</h2>
            <p className="text-xl text-gray-400">Enterprise-grade security meets user privacy</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<LockClosedIcon className="w-8 h-8" />}
              title="End-to-End Encryption"
              description="AES-256-GCM encryption with PBKDF2 key derivation (100k iterations). Your data never leaves your device unencrypted."
              gradient="from-blue-500 to-cyan-500"
            />
            
            <FeatureCard
              icon={<KeyIcon className="w-8 h-8" />}
              title="Zero-Knowledge Proofs"
              description="Prove attributes without revealing data using Groth16 zkSNARKs. Cryptographically secure and mathematically sound."
              gradient="from-purple-500 to-pink-500"
            />
            
            <FeatureCard
              icon={<ShieldCheckIcon className="w-8 h-8" />}
              title="Blockchain Anchoring"
              description="Commitment hashes stored on permissioned blockchain. Immutable audit trail without exposing personal information."
              gradient="from-green-500 to-emerald-500"
            />
            
            <FeatureCard
              icon={<DocumentCheckIcon className="w-8 h-8" />}
              title="Digital Signatures"
              description="ECDSA P-256 signatures for authentication. Web Crypto API ensures keys never leave secure storage."
              gradient="from-orange-500 to-red-500"
            />
            
            <FeatureCard
              icon={<ChartBarIcon className="w-8 h-8" />}
              title="Selective Disclosure"
              description="Share only what's needed. Prove age without birthdate, citizenship without address."
              gradient="from-indigo-500 to-purple-500"
            />
            
            <FeatureCard
              icon={<GlobeAltIcon className="w-8 h-8" />}
              title="Decentralized Trust"
              description="No central authority holds your data. You control what to share and when."
              gradient="from-teal-500 to-cyan-500"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-xl text-gray-400">Three simple steps to privacy-preserving verification</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              title="Store Credentials"
              description="Upload your documents. They're encrypted locally with AES-256-GCM before storage. Only commitment hashes go on-chain."
            />
            <StepCard
              number="02"
              title="Generate Proofs"
              description="When verification is needed, generate a zero-knowledge proof. Cryptographically prove attributes without revealing raw data."
            />
            <StepCard
              number="03"
              title="Instant Verification"
              description="Verifiers check proofs in milliseconds. Mathematical certainty without compromising your privacy."
            />
          </div>
        </div>
      </section>

      {/* Crypto Tech Stack */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Cryptographic Stack</h2>
            <p className="text-xl text-gray-400">Built with industry-leading security protocols</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <TechCard name="AES-256-GCM" description="Symmetric Encryption" />
            <TechCard name="ECDSA P-256" description="Digital Signatures" />
            <TechCard name="PBKDF2" description="Key Derivation" />
            <TechCard name="SHA-256" description="Hash Function" />
            <TechCard name="Groth16" description="zkSNARK Protocol" />
            <TechCard name="BN128" description="Elliptic Curve" />
            <TechCard name="Web Crypto" description="Browser Security" />
            <TechCard name="IndexedDB" description="Encrypted Storage" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Take Control of Your Privacy?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join the future of identity verification. No compromises on security or privacy.
            </p>
            <Link
              to="/auth"
              className="inline-block px-8 py-4 bg-white text-purple-600 rounded-xl hover:bg-gray-100 transition font-bold text-lg shadow-xl"
            >
              Get Started Now →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p className="mb-4">© 2024 ZK-KYC. Built with zero-knowledge proofs and blockchain technology.</p>
          <p className="text-sm">🔒 Your privacy is our priority. No data is ever stored unencrypted.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient }: any) {
  return (
    <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition group">
      <div className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition`}>
        <div className="text-white">{icon}</div>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: any) {
  return (
    <div className="relative">
      <div className="text-6xl font-bold text-white/10 mb-4">{number}</div>
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

function TechCard({ name, description }: any) {
  return (
    <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition">
      <div className="text-lg font-bold text-white mb-1">{name}</div>
      <div className="text-sm text-gray-400">{description}</div>
    </div>
  );
}
