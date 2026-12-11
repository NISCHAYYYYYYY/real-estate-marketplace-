import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loginAsDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter your email and password');
      return;
    }
    login(email, password, role);
    navigate('/dashboard');
  };

  const handleQuickDemo = (type) => {
    loginAsDemo(type);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex items-center justify-center py-16 px-4 font-sans transition-colors duration-200">
      <div className="max-w-md w-full">
        
        {/* Logo Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white shadow-md">
              <Building className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-sans">
              Backstreet <span className="text-brand-600 dark:text-brand-400">Properties</span>
            </span>
          </Link>
          <h2 className="text-2xl font-black text-navy-950 dark:text-white">Welcome Back</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sign in to manage your listings and enquiries</p>
        </div>

        {/* 1-Click Quick Demo Login Box */}
        <div className="bg-brand-50/60 dark:bg-brand-950/40 border border-brand-200/80 dark:border-brand-800/80 rounded-2xl p-4 mb-6 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-700 dark:text-brand-300 uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Instant Demo Logins</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('owner')}
              className="py-2 px-3 rounded-xl bg-white dark:bg-navy-900 text-navy-950 dark:text-white hover:bg-brand-600 hover:text-white font-bold text-xs shadow-xs border border-brand-200/60 dark:border-brand-800/60 transition-colors"
            >
              Sign In as Owner
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('buyer')}
              className="py-2 px-3 rounded-xl bg-white dark:bg-navy-900 text-navy-950 dark:text-white hover:bg-brand-600 hover:text-white font-bold text-xs shadow-xs border border-brand-200/60 dark:border-brand-800/60 transition-colors"
            >
              Sign In as Buyer
            </button>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-navy-900 rounded-3xl p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft transition-colors duration-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Role selector */}
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1.5">
                I am a:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['buyer', 'owner', 'agent'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 rounded-xl text-xs font-bold capitalize border transition-all ${
                      role === r
                        ? 'bg-navy-900 dark:bg-brand-600 border-navy-900 dark:border-brand-600 text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-navy-950 border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-950 dark:text-white text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                <input type="checkbox" className="rounded accent-brand-600" defaultChecked />
                <span>Remember me</span>
              </label>
              <span className="text-brand-600 dark:text-brand-400 font-bold hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-navy-900 dark:bg-brand-600 hover:bg-brand-600 dark:hover:bg-brand-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-navy-800 text-center text-xs text-slate-500 dark:text-slate-400">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-bold text-brand-600 dark:text-brand-400 hover:underline">
              Create an Account
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
