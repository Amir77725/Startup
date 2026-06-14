import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../utils/types';
export function Login() {
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const languages: Language[] = ['UZ', 'EN', 'RU'];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - just navigate to main
    navigate('/');
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-tez-light">
      {/* Left Panel - Brand */}
      <div className="hidden md:flex md:w-1/2 bg-tez-slate p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-4 border-white"></div>
          <div className="absolute top-1/2 right-12 w-64 h-64 rounded-full border-4 border-white"></div>
        </div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-tez-emerald flex items-center justify-center">
              <span className="text-white font-bold text-2xl">T</span>
            </div>
            <span className="font-bold text-2xl text-white">Tez Business</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
            {t('auth.value_prop')}
          </h1>
          <div className="flex gap-8 text-gray-300">
            <div>
              <p className="text-3xl font-bold text-white mb-1">500+</p>
              <p className="text-sm">Active Businesses</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-1">$10M+</p>
              <p className="text-sm">Invested</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 bg-white relative">
        {/* Language Switcher */}
        <div className="absolute top-6 right-6 flex gap-2">
          {languages.map((lang) =>
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${language === lang ? 'bg-tez-emerald text-white font-medium' : 'text-tez-gray hover:bg-tez-light'}`}>
            
              {lang}
            </button>
          )}
        </div>

        <div className="max-w-md w-full mx-auto">
          {/* Mobile Logo */}
          <div className="md:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-tez-emerald flex items-center justify-center">
              <span className="text-white font-bold text-2xl">T</span>
            </div>
            <span className="font-bold text-2xl text-tez-slate">
              Tez Business
            </span>
          </div>

          <h2 className="text-3xl font-bold text-tez-slate mb-2">
            {t('auth.welcome')}
          </h2>
          <p className="text-tez-gray mb-8">
            {t('auth.no_account')}{' '}
            <Link
              to="/signup"
              className="text-tez-emerald font-medium hover:underline">
              
              {t('auth.signup')}
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-tez-slate mb-2">
                
                {t('auth.email')}
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-tez-light focus:bg-white focus:outline-none focus:ring-2 focus:ring-tez-emerald focus:border-transparent transition-all"
                placeholder="name@example.com" />
              
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-tez-slate mb-2">
                
                {t('auth.password')}
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-tez-light focus:bg-white focus:outline-none focus:ring-2 focus:ring-tez-emerald focus:border-transparent transition-all pr-12"
                  placeholder="••••••••" />
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-tez-gray hover:text-tez-slate">
                  
                  {showPassword ?
                  <EyeOff className="h-5 w-5" /> :

                  <Eye className="h-5 w-5" />
                  }
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${remember ? 'bg-tez-emerald border-tez-emerald' : 'border-gray-300 bg-white'}`}
                  onClick={() => setRemember(!remember)}>
                  
                  {remember && <Check className="h-3 w-3 text-white" />}
                </div>
                <span className="text-sm text-tez-slate">
                  {t('auth.remember')}
                </span>
              </label>
              <a
                href="#"
                className="text-sm font-medium text-tez-emerald hover:underline">
                
                {t('auth.forgot')}
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-tez-emerald text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors">
              
              {t('auth.login')}
            </button>
          </form>
        </div>
      </div>
    </div>);

}