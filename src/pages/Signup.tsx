import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Check,
  ArrowRight,
  Briefcase,
  TrendingUp } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useRole } from '../contexts/RoleContext';
import { Language } from '../utils/types';
export function Signup() {
  const { t, language, setLanguage } = useLanguage();
  const { setRole } = useRole();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<
    'Investor' | 'Business Owner' | null>(
    null);
  const languages: Language[] = ['UZ', 'EN', 'RU'];
  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };
  const handleComplete = () => {
    if (selectedRole) {
      setRole(selectedRole);
      navigate('/');
    }
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-tez-light">
      {/* Left Panel - Brand */}
      <div className="hidden md:flex md:w-1/2 bg-tez-slate p-12 flex-col justify-between relative overflow-hidden">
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
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 bg-white relative overflow-y-auto">
        {/* Language Switcher */}
        <div className="absolute top-6 right-6 flex gap-2 z-20">
          {languages.map((lang) =>
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${language === lang ? 'bg-tez-emerald text-white font-medium' : 'text-tez-gray hover:bg-tez-light'}`}>
            
              {lang}
            </button>
          )}
        </div>

        <div className="max-w-md w-full mx-auto pt-12 md:pt-0">
          {/* Mobile Logo */}
          <div className="md:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-tez-emerald flex items-center justify-center">
              <span className="text-white font-bold text-2xl">T</span>
            </div>
            <span className="font-bold text-2xl text-tez-slate">
              Tez Business
            </span>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ?
            <motion.div
              key="step1"
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: 20
              }}
              transition={{
                duration: 0.3
              }}>
              
                <h2 className="text-3xl font-bold text-tez-slate mb-2">
                  {t('auth.create_account')}
                </h2>
                <p className="text-tez-gray mb-8">
                  {t('auth.has_account')}{' '}
                  <Link
                  to="/login"
                  className="text-tez-emerald font-medium hover:underline">
                  
                    {t('auth.login')}
                  </Link>
                </p>

                <form onSubmit={handleNext} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-tez-slate mb-2">
                      {t('auth.name')}
                    </label>
                    <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-tez-light focus:bg-white focus:outline-none focus:ring-2 focus:ring-tez-emerald focus:border-transparent transition-all"
                    placeholder="John Doe" />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-tez-slate mb-2">
                      {t('auth.email')}
                    </label>
                    <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-tez-light focus:bg-white focus:outline-none focus:ring-2 focus:ring-tez-emerald focus:border-transparent transition-all"
                    placeholder="name@example.com" />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-tez-slate mb-2">
                      {t('auth.phone')}
                    </label>
                    <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-tez-light focus:bg-white focus:outline-none focus:ring-2 focus:ring-tez-emerald focus:border-transparent transition-all"
                    placeholder="+998 90 123 45 67" />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-tez-slate mb-2">
                      {t('auth.password')}
                    </label>
                    <div className="relative">
                      <input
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

                  <button
                  type="submit"
                  className="w-full bg-tez-emerald text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 mt-4">
                  
                    Next Step
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </motion.div> :

            <motion.div
              key="step2"
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: 20
              }}
              transition={{
                duration: 0.3
              }}>
              
                <button
                onClick={() => setStep(1)}
                className="text-sm text-tez-gray hover:text-tez-slate mb-6 flex items-center gap-1">
                
                  ← Back
                </button>

                <h2 className="text-3xl font-bold text-tez-slate mb-2">
                  {t('auth.role.title')}
                </h2>
                <p className="text-tez-gray mb-8">
                  Select how you want to use Tez Business.
                </p>

                <div className="space-y-4">
                  {/* Investor Card */}
                  <div
                  onClick={() => setSelectedRole('Investor')}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${selectedRole === 'Investor' ? 'border-tez-emerald bg-emerald-50/50' : 'border-gray-200 hover:border-emerald-200 hover:bg-tez-light'}`}>
                  
                    <div className="flex items-start gap-4">
                      <div
                      className={`p-3 rounded-xl ${selectedRole === 'Investor' ? 'bg-tez-emerald text-white' : 'bg-white border border-gray-200 text-tez-slate'}`}>
                      
                        <TrendingUp className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-tez-slate mb-1">
                          {t('nav.role.investor')}
                        </h3>
                        <p className="text-sm text-tez-gray">
                          {t('auth.role.investor_desc')}
                        </p>
                      </div>
                      <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedRole === 'Investor' ? 'border-tez-emerald bg-tez-emerald' : 'border-gray-300'}`}>
                      
                        {selectedRole === 'Investor' &&
                      <Check className="h-3 w-3 text-white" />
                      }
                      </div>
                    </div>
                  </div>

                  {/* Business Owner Card */}
                  <div
                  onClick={() => setSelectedRole('Business Owner')}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${selectedRole === 'Business Owner' ? 'border-tez-emerald bg-emerald-50/50' : 'border-gray-200 hover:border-emerald-200 hover:bg-tez-light'}`}>
                  
                    <div className="flex items-start gap-4">
                      <div
                      className={`p-3 rounded-xl ${selectedRole === 'Business Owner' ? 'bg-tez-emerald text-white' : 'bg-white border border-gray-200 text-tez-slate'}`}>
                      
                        <Briefcase className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-tez-slate mb-1">
                          {t('nav.role.business')}
                        </h3>
                        <p className="text-sm text-tez-gray">
                          {t('auth.role.business_desc')}
                        </p>
                      </div>
                      <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedRole === 'Business Owner' ? 'border-tez-emerald bg-tez-emerald' : 'border-gray-300'}`}>
                      
                        {selectedRole === 'Business Owner' &&
                      <Check className="h-3 w-3 text-white" />
                      }
                      </div>
                    </div>
                  </div>
                </div>

                <button
                onClick={handleComplete}
                disabled={!selectedRole}
                className={`w-full py-3 rounded-xl font-medium transition-colors mt-8 ${selectedRole ? 'bg-tez-emerald text-white hover:bg-emerald-600' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                
                  {t('auth.signup')}
                </button>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </div>);

}