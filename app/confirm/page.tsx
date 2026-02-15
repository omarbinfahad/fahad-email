'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Spline from '@splinetool/react-spline';

function ConfirmContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const name = searchParams.get('name');
  const [status, setStatus] = useState('verifying');

  useEffect(() => {
    if (email && name && status === 'verifying') {
      // Trigger the Welcome Email API
      fetch('/api/welcome', {
        method: 'POST',
        body: JSON.stringify({ email, name }),
        headers: { 'Content-Type': 'application/json' },
      })
      .then((res) => {
        if (res.ok) setStatus('success');
        else setStatus('error');
      });
    }
  }, [email, name, status]);

  return (
    <div className="relative z-10 p-8 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl text-center max-w-md mx-4">
      {status === 'verifying' && (
        <h1 className="text-2xl font-bold text-white animate-pulse">Verifying...</h1>
      )}
      {status === 'success' && (
        <div>
          <h1 className="text-3xl font-bold text-green-400 mb-2">Success!</h1>
          <p className="text-slate-300">Your email has been verified. Check your inbox for the welcome kit.</p>
        </div>
      )}
      {status === 'error' && (
        <h1 className="text-2xl font-bold text-red-400">Something went wrong.</h1>
      )}
    </div>
  );
}

export default function ConfirmPage() {
  return (
    <main className="h-screen w-full relative bg-black flex items-center justify-center overflow-hidden">
      {/* Reusing the background for consistency */}
      <div className="absolute inset-0 z-0">
        <Spline scene="/scene.splinecode" />
      </div>
      <Suspense fallback={<div className="text-white">Loading...</div>}>
        <ConfirmContent />
      </Suspense>
    </main>
  );
}