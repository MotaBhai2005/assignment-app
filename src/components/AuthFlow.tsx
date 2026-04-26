import { useAuth } from "../context/AuthContext";
import { usePhoneAuth } from "../hooks/usePhoneAuth";
import { OtpInput } from "./OtpInput";

export function AuthFlow() {
  const { user: contextUser, token, signOutUser } = useAuth();
  const {
    step,
    phoneNumber,
    setPhoneNumber,
    otp,
    setOtp,
    loading,
    error,
    user,
    sendOtp,
    verifyOtp,
    reset,
  } = usePhoneAuth();

  const handleSignOut = async () => {
    await signOutUser();
    reset();
  };

  if (contextUser) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center p-4 relative overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        
        <div className="glass rounded-3xl p-8 sm:p-12 w-full max-w-lg z-10 animate-float">
          <div className="w-20 h-20 rounded-full bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(6,182,212,0.3)] mx-auto">
            <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2 text-center text-glow">Connection Secured</h2>
          <p className="text-slate-400 mb-8 text-center text-sm uppercase tracking-widest font-semibold">Authenticated Portal</p>
          
          <div className="bg-slate-900/50 rounded-2xl p-6 mb-8 border border-white/5 shadow-inner">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Identity</span>
              <span className="text-sm text-slate-200 font-medium">{contextUser.phoneNumber}</span>
            </div>
            
            <p className="text-xs font-bold text-cyan-400 mb-1 uppercase tracking-widest">User ID</p>
            <p className="text-sm text-slate-300 mb-5 break-all font-mono bg-slate-950/50 p-2 rounded-lg border border-white/5">{contextUser.uid}</p>
            
            <p className="text-xs font-bold text-cyan-400 mb-1 uppercase tracking-widest">Session Token</p>
            <p className="text-xs text-slate-400 break-all font-mono bg-slate-950/50 p-2 rounded-lg border border-white/5">
              {token?.slice(0, 48)}...
            </p>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full py-4 rounded-xl bg-slate-800/80 border border-white/10 text-sm font-bold text-white hover:bg-slate-700 hover:border-cyan-500/50 transition-all focus:outline-none focus:ring-4 focus:ring-cyan-500/20 shadow-lg"
          >
            Terminate Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="glass rounded-3xl p-8 sm:p-12 w-full max-w-md z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Header */}
        <div className="mb-10 text-center animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(6,182,212,0.4)] mx-auto transform rotate-3 hover:rotate-0 transition-transform">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2 text-glow">
            {step === "PHONE" ? "Access Portal" : "Identity Check"}
          </h1>
          <p className="text-slate-400 font-medium text-sm">
            {step === "PHONE"
              ? "Establish a secure connection with your mobile."
              : `Transmission sent to ${phoneNumber}.`}
          </p>
        </div>

        {/* Form Content */}
        <div className="space-y-6">
          {step === "PHONE" && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div>
                <label className="block text-xs font-bold text-cyan-400 mb-3 uppercase tracking-wider">
                  Mobile Identity
                </label>
                <div className="flex rounded-xl overflow-hidden glass-input transition-all">
                  <span className="pl-5 pr-3 flex items-center bg-slate-900/50 border-r border-white/10 text-cyan-400 font-bold">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="98765 43210"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-5 py-4 text-lg font-medium text-white outline-none bg-transparent placeholder-slate-500"
                  />
                </div>
              </div>

              {error && (
                <div className="text-sm font-semibold text-rose-400 p-4 bg-rose-950/50 rounded-xl border border-rose-500/30 flex items-start gap-3 backdrop-blur-md">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                  <span>{error}</span>
                </div>
              )}

              <button
                onClick={sendOtp}
                disabled={loading || phoneNumber.length < 10}
                className="w-full py-4 mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 text-white font-bold text-base rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] focus:outline-none focus:ring-4 focus:ring-cyan-500/50 border border-cyan-400/50"
              >
                {loading ? "Initializing..." : "Initialize Connection →"}
              </button>
            </div>
          )}

          {step === "OTP" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
              <OtpInput value={otp} onChange={setOtp} />

              {error && (
                <div className="text-sm font-semibold text-rose-400 p-4 bg-rose-950/50 rounded-xl border border-rose-500/30 flex items-start gap-3 backdrop-blur-md">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                  <span>{error}</span>
                </div>
              )}

              <button
                onClick={verifyOtp}
                disabled={loading || otp.length < 6}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 text-white font-bold text-base rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(147,51,234,0.6)] focus:outline-none focus:ring-4 focus:ring-purple-500/50 border border-purple-400/50"
              >
                {loading ? "Decrypting..." : "Verify Identity"}
              </button>

              <button
                onClick={reset}
                className="w-full text-sm font-bold text-slate-400 hover:text-cyan-400 transition-colors"
              >
                Abort & Return
              </button>
            </div>
          )}
        </div>

        <div id="recaptcha-container" className="mt-4 flex justify-center" />
      </div>
    </div>
  );
}