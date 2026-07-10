import React from 'react'
import BorderGlow from './ui/BorderGlow';

const Login = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#5E5368] via-[#4a246f] to-[#000000] px-4 py-6 sm:px-6 lg:px-8">
      <BorderGlow
        edgeSensitivity={30}
        glowColor="40 80 80"
        backgroundColor="#120F17"
        borderRadius={28}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={25}
        animated={false}
        colors={['#c084fc', '#f472b6', '#38bdf8']}
        className="w-full max-w-[720px] min-h-[380px] md:w-[60vw] md:min-h-[60vh] md:max-h-[600px] lg:w-[56vw]"
      >
        <div className="flex h-full flex-col gap-4 p-6 text-white sm:p-8 md:p-10 lg:flex-row lg:items-center lg:gap-8 lg:p-12">
          <div className="flex-[1.3] space-y-4">
            <p className="text-4xl text-base uppercase tracking-[0.5em] text-slate-400">Expense Analyzer</p>
            <h2 className="text-4xl font-semibold sm:text-5xl">Welcome</h2>
            <p className="max-w-lg text-base text-slate-300 sm:text-lg lg:text-xl">
              Sign in to track your spending and stay on top of your budget.
            </p>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-sm sm:p-8">
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-slate-300">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300">Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400"
                />
              </div>
              <button className="w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-4 py-3 font-medium text-white transition hover:opacity-90">
                Log In
              </button>
            </div>
          </div>
        </div>
      </BorderGlow>
    </div>
  )
}

export default Login