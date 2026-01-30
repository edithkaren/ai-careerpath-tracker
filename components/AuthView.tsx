
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface AuthViewProps {
  onLogin: (user: User) => void;
  onRegister: (user: User) => void;
  existingUsers: User[];
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin, onRegister, existingUsers }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(UserRole.CANDIDATE);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isLogin) {
      // Find existing user
      const user = existingUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        // In a real app, verify password here
        onLogin(user);
      } else {
        setError('No account found with this email. Please register first.');
      }
    } else {
      // Register new user
      const exists = existingUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        setError('An account with this email already exists.');
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: name || email.split('@')[0],
        email: email.toLowerCase(),
        role,
        bio: '',
        education: [],
        experience: [],
        certifications: [],
        // Fixed: Renamed 'socials' to 'socialLinks' and initialized as empty array
        socialLinks: []
      };
      
      onRegister(newUser);
      setSuccess('Account created successfully! Please login with your credentials.');
      setIsLogin(true);
      // Keep email for convenience, clear other sensitive fields
      setPassword('');
      setName('');
    }
  };

  return (
    <div className="flex justify-center items-center py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100 animate-in fade-in zoom-in-95 duration-300">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-slate-500 mt-2 font-medium">The AI-powered way to manage your career</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-bold flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 text-emerald-600 text-sm rounded-xl font-bold flex items-center gap-2 animate-bounce">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="space-y-1">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-semibold"
                placeholder="John Doe"
              />
            </div>
          )}
          
          <div className="space-y-1">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-semibold"
              placeholder="john@example.com"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-semibold"
              placeholder="••••••••"
            />
          </div>

          {!isLogin && (
            <div className="space-y-3">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Account Type</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRole(UserRole.CANDIDATE)}
                  className={`py-3 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${
                    role === UserRole.CANDIDATE 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-blue-200'
                  }`}
                >
                  Candidate
                </button>
                <button
                  type="button"
                  onClick={() => setRole(UserRole.RECRUITER)}
                  className={`py-3 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${
                    role === UserRole.RECRUITER 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-blue-200'
                  }`}
                >
                  Recruiter
                </button>
                <button
                  type="button"
                  onClick={() => setRole(UserRole.ADMIN)}
                  className={`py-3 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${
                    role === UserRole.ADMIN 
                    ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-200' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-red-200'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-black transition-all shadow-xl shadow-slate-200 mt-4 active:scale-95"
          >
            {isLogin ? 'Sign In Now' : 'Create My Account'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm font-medium text-slate-500">
          {isLogin ? "New to CareerPath?" : "Already have an account?"}{' '}
          <button 
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setSuccess('');
            }}
            className="text-blue-600 font-black hover:underline ml-1"
          >
            {isLogin ? 'Register Here' : 'Login Instead'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
