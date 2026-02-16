'use client';
import Spline from '@splinetool/react-spline';
import { useState } from 'react';
// 1. Import the icons from lucide-react
import { Twitter, Linkedin, Instagram, Loader2 } from 'lucide-react';

export default function Home() {
  const [step, setStep] = useState<'email' | 'details'>('email');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  
  const [email, setEmail] = useState('');
  const [serverCode, setServerCode] = useState('');
  const [userCode, setUserCode] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/otp', {
        method: 'POST',
        body: JSON.stringify({ email }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (res.ok) {
        setServerCode(data.signature);
        setStep('details');
        setStatus('idle');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userCode !== serverCode) {
      alert("Invalid Code!");
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        body: JSON.stringify({ email, firstName, lastName }),
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen w-full relative bg-black font-sans overflow-x-hidden selection:bg-blue-500/30">
      
      {/* LOADING SCREEN */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000 ${is3DLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex flex-col items-center gap-4">
          {/* Using Lucide Loader icon here */}
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
          <p className="text-blue-500 font-medium tracking-widest animate-pulse">LOADING WORLD...</p>
        </div>
      </div>

      {/* 3D BACKGROUND */}
      <div className="fixed inset-0 z-0">
        <Spline scene="/scene.splinecode" onLoad={() => setIs3DLoaded(true)} />
      </div>

      {/* MAIN CONTENT - THE MOBILE FIX IS HERE */}
      {/* pointer-events-none allows touches to pass through empty spaces to the 3D background */}
      <div className="relative z-10 container mx-auto min-h-screen px-6 py-12 flex flex-col justify-end md:justify-center md:grid md:grid-cols-2 md:items-center gap-12 pointer-events-none">
        
        {/* LEFT TEXT - pointer-events-auto lets you select text */}
        <div className="text-left space-y-6 md:pr-12 pt-[45vh] md:pt-0 pointer-events-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-2xl">
            Stay Ahead of the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Digital Curve.
            </span>
          </h1>
          <p className="text-lg text-slate-300 md:text-xl max-w-lg font-light leading-relaxed drop-shadow-md">
            Join our exclusive newsletter for weekly insights. No spam, just value.
          </p>
        </div>

        {/* RIGHT FORM - pointer-events-auto lets you type */}
        <div className="w-full max-w-md mx-auto md:mx-0 md:ml-auto pb-24 md:pb-0 pointer-events-auto">
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl ring-1 ring-white/5 transition-all duration-500">
            {status === 'success' ? (
              <div className="text-center py-8">
                <h2 className="text-3xl font-bold text-green-400 mb-2">You're In!</h2>
                <p className="text-slate-300">Welcome to the inner circle.</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">fahad.email</h2>
                  <p className="text-slate-300 text-sm">{step === 'email' ? 'Subscribe to get started.' : 'Verify your details.'}</p>
                </div>
                <form onSubmit={step === 'email' ? handleVerify : handleJoin} className="flex flex-col gap-4">
                  {step === 'email' && (
                    <div className="animate-in fade-in slide-in-from-right duration-300">
                      <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
                    </div>
                  )}
                  {step === 'details' && (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right duration-300">
                      <input type="text" placeholder="Enter 6-digit Code" value={userCode} onChange={(e) => setUserCode(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-center tracking-widest font-mono" />
                      <div className="flex gap-4">
                        <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                        <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                      </div>
                    </div>
                  )}
                  <button type="submit" disabled={status === 'loading'} className={`w-full font-medium py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] bg-blue-600 hover:bg-blue-500 text-white hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] ${status === 'loading' ? 'opacity-70 cursor-wait' : ''}`}>
                    {status === 'loading' ? 'Processing...' : (step === 'email' ? 'Verify Email' : 'Join the list')}
                  </button>
                  {status === 'error' && <p className="text-red-400 text-sm text-center mt-2">Something went wrong. Please try again.</p>}
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* FOOTER - Now using clean Lucide icons */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex flex-col items-center gap-4 text-center pointer-events-none">
        <div className="flex gap-6 pointer-events-auto">
            <a href="https://twitter.com/fahadomarbin" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <Twitter className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/omarbinfahad" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/o.marbf" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <Instagram className="w-5 h-5" />
            </a>
        </div>
        <p className="text-xs text-slate-500 font-medium">Made with love from Sydney, Australia</p>
      </div>
    </main>
  );
}