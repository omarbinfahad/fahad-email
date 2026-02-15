'use client';
import Spline from '@splinetool/react-spline';
import { useState } from 'react';

export default function Home() {
  // UI States
  const [step, setStep] = useState<'email' | 'details'>('email');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  
  // Form Data
  const [email, setEmail] = useState('');
  const [serverCode, setServerCode] = useState(''); // Stores the correct code
  const [userCode, setUserCode] = useState('');     // Stores what user types
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  // STEP 1: Send Verification Code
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

  // STEP 2: Check Code & Join
  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (userCode !== serverCode) {
      alert("Invalid Code! Please check your email.");
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        body: JSON.stringify({ email, firstName, lastName }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen w-full relative bg-black font-sans overflow-x-hidden selection:bg-blue-500/30">
      
      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <Spline scene="/scene.splinecode" />
      </div>

      <div className="relative z-10 container mx-auto min-h-screen px-6 py-12 flex flex-col justify-end md:justify-center md:grid md:grid-cols-2 md:items-center gap-12">
        
        {/* Left Text */}
        <div className="text-left space-y-6 md:pr-12 pt-[45vh] md:pt-0 pointer-events-none md:pointer-events-auto">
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

        {/* Right Form */}
        <div className="w-full max-w-md mx-auto md:mx-0 md:ml-auto pb-24 md:pb-0">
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
                  <p className="text-slate-300 text-sm">
                    {step === 'email' ? 'Subscribe to get started.' : 'Verify your details.'}
                  </p>
                </div>

                <form onSubmit={step === 'email' ? handleVerify : handleJoin} className="flex flex-col gap-4">
                  
                  {step === 'email' && (
                    <div className="animate-in fade-in slide-in-from-right duration-300">
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                      />
                    </div>
                  )}

                  {step === 'details' && (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right duration-300">
                      <input
                        type="text"
                        placeholder="Enter 6-digit Code"
                        value={userCode}
                        onChange={(e) => setUserCode(e.target.value)}
                        required
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-center tracking-widest font-mono"
                      />
                      <div className="flex gap-4">
                        <input
                          type="text"
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                          className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                        <input
                          type="text"
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                          className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                      </div>
                    </div>
                  )}
                  
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className={`w-full font-medium py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] bg-blue-600 hover:bg-blue-500 text-white hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]
                      ${status === 'loading' ? 'opacity-70 cursor-wait' : ''}
                    `}
                  >
                    {status === 'loading' 
                      ? 'Processing...' 
                      : (step === 'email' ? 'Verify Email' : 'Join the list')
                    }
                  </button>

                  {status === 'error' && (
                    <p className="text-red-400 text-sm text-center mt-2">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* FOOTER - NOW WITH SOCIAL ICONS */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex flex-col items-center gap-4 text-center pointer-events-none md:pointer-events-auto">
        <div className="flex gap-6 pointer-events-auto">
            {/* X (Twitter) */}
            <a href="https://x.com/fahadomarbin" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/omarbinfahad" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
            </a>
            {/* Instagram */}
            <a href="https://www.instagram.com/o.marbf/" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.9c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
            </a>
        </div>
        <p className="text-xs text-slate-500 font-medium">Made with love from Sydney, Australia</p>
      </div>
    </main>
  );
}