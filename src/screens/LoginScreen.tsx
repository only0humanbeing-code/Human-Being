import React, { useState } from 'react';
import { ArrowRight, KeyRound, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { QuickKartLogoBadge } from '../components/ProductArtwork';

interface LoginScreenProps {
  defaultPhone: string;
  onVerifyOtp: (phone: string, otp: string) => string | null;
}

export function LoginScreen({ defaultPhone, onVerifyOtp }: LoginScreenProps) {
  const [phone, setPhone] = useState(defaultPhone || '9876543210');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setError('Enter a valid 10-digit Indian mobile number');
      return;
    }
    setError(null);
    setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const err = onVerifyOtp(phone, otp);
    if (err) {
      setError(err);
    } else {
      setError(null);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F6F8] px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
        {/* QuickGreen Banner Header */}
        <div className="bg-gradient-to-br from-[#5D9923] to-[#437416] px-6 py-8 text-white">
          <QuickKartLogoBadge compact />
          <h1 className="mt-5 font-display text-2xl font-extrabold leading-tight">
            Groceries delivered in 10 minutes
          </h1>
          <p className="mt-1.5 text-sm text-white/85">
            Fresh produce, dairy, staples &amp; 280+ Indian household favourites at your doorstep.
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label
                  htmlFor="login-phone"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#6B7280]"
                >
                  Mobile Number
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-gray-300 bg-white focus-within:border-[#5D9923] focus-within:ring-2 focus-within:ring-[#5D9923]/20">
                  <span className="flex items-center gap-1 border-r border-gray-200 bg-[#F4F6F8] px-3 py-3 text-sm font-bold text-[#374151]">
                    <Phone className="h-4 w-4 text-[#5D9923]" />
                    +91
                  </span>
                  <input
                    id="login-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                      setError(null);
                    }}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-3 text-sm font-semibold text-[#1F2937] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#EEF7E5] px-3.5 py-2.5 text-xs text-[#284D09]">
                <span className="font-semibold">Demo account ready for instant login</span>
                <button
                  type="button"
                  onClick={() => {
                    setPhone('9876543210');
                    setError(null);
                  }}
                  className="font-extrabold underline hover:text-[#437416]"
                >
                  Use 9876543210
                </button>
              </div>

              {error && (
                <p role="alert" className="text-xs font-bold text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5D9923] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#437416]"
              >
                Send OTP
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span>
                  OTP sent to <strong className="text-[#1F2937]">+91 {phone}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp('');
                    setError(null);
                  }}
                  className="font-bold text-[#5D9923] hover:underline"
                >
                  Change
                </button>
              </div>

              <div>
                <label
                  htmlFor="login-otp"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#6B7280]"
                >
                  Enter 4-Digit OTP
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-gray-300 bg-white focus-within:border-[#5D9923] focus-within:ring-2 focus-within:ring-[#5D9923]/20">
                  <span className="border-r border-gray-200 bg-[#F4F6F8] px-3 py-3 text-[#5D9923]">
                    <KeyRound className="h-4 w-4" />
                  </span>
                  <input
                    id="login-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, '').slice(0, 4));
                      setError(null);
                    }}
                    placeholder="1234"
                    className="w-full px-3.5 py-3 text-base font-extrabold tracking-[0.4em] text-[#1F2937] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  Demo OTP is <strong>1234</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOtp('1234');
                    setError(null);
                  }}
                  className="font-extrabold text-[#437416] underline"
                >
                  Auto-fill 1234
                </button>
              </div>

              {error && (
                <p role="alert" className="text-xs font-bold text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5D9923] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#437416]"
              >
                Verify &amp; Continue
                <ShieldCheck className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
