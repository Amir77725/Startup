import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Bell,
  MessageSquare,
  User,
  Menu,
  X,
  ChevronDown,
  Check,
  Plus } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useRole } from '../contexts/RoleContext';
import { Language } from '../utils/types';
import { AddBusinessModal } from './AddBusinessModal';
export function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const { role, setRole } = useRole();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isAddBusinessOpen, setIsAddBusinessOpen] = useState(false);
  const navLinks =
  role === 'Investor' ?
  [
  {
    path: '/',
    label: t('nav.main')
  },
  {
    path: '/investments',
    label: t('nav.investments')
  },
  {
    path: '/ratings',
    label: t('nav.ratings')
  },
  {
    path: '/profile',
    label: t('nav.profile')
  }] :

  [
  {
    path: '/',
    label: t('nav.main')
  },
  {
    path: '/investments',
    label: t('nav.investments')
  },
  {
    path: '/business',
    label: t('nav.business_profit')
  },
  {
    path: '/profile',
    label: t('nav.profile')
  }];

  const languages: Language[] = ['UZ', 'EN', 'RU'];
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-tez-emerald flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="font-bold text-xl text-tez-slate hidden sm:block">
                Tez Business
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${location.pathname === link.path ? 'text-tez-emerald' : 'text-tez-gray hover:text-tez-slate'}`}>
              
                {link.label}
              </Link>
            )}
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-tez-gray" />
              </div>
              <input
                type="text"
                placeholder={t('nav.search')}
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full bg-tez-light text-sm placeholder-tez-gray focus:outline-none focus:ring-2 focus:ring-tez-emerald focus:border-transparent transition-all" />
              
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {role === 'Business Owner' &&
            <button
              onClick={() => setIsAddBusinessOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-tez-emerald text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
              
                <Plus className="h-4 w-4" />
                {t('nav.add_business')}
              </button>
            }

            {/* Notifications */}
            <button className="relative p-2 text-tez-gray hover:text-tez-slate transition-colors rounded-full hover:bg-tez-light">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-tez-emerald ring-2 ring-white" />
            </button>

            {/* Messages */}
            <button className="relative p-2 text-tez-gray hover:text-tez-slate transition-colors rounded-full hover:bg-tez-light hidden sm:block">
              <MessageSquare className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-tez-emerald ring-2 ring-white" />
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1 p-2 text-sm font-medium text-tez-slate hover:bg-tez-light rounded-md transition-colors">
                
                {language}
                <ChevronDown className="h-4 w-4 text-tez-gray" />
              </button>

              {isLangMenuOpen &&
              <div className="absolute right-0 mt-2 w-24 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                  {languages.map((lang) =>
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setIsLangMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-tez-slate hover:bg-tez-light flex items-center justify-between">
                  
                      {lang}
                      {language === lang &&
                  <Check className="h-4 w-4 text-tez-emerald" />
                  }
                    </button>
                )}
                </div>
              }
            </div>

            {/* Profile Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1 rounded-full border border-gray-200 hover:border-gray-300 transition-colors">
                
                <div className="h-8 w-8 rounded-full bg-tez-light flex items-center justify-center overflow-hidden">
                  <User className="h-5 w-5 text-tez-gray" />
                </div>
              </button>

              {isProfileMenuOpen &&
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-tez-slate">
                      John Doe
                    </p>
                    <p className="text-xs text-tez-gray capitalize">{role}</p>
                  </div>
                  <div className="py-1">
                    <button
                    onClick={() => {
                      setRole(
                        role === 'Investor' ? 'Business Owner' : 'Investor'
                      );
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-tez-slate hover:bg-tez-light flex items-center justify-between">
                    
                      Switch to{' '}
                      {role === 'Investor' ?
                    t('nav.role.business') :
                    t('nav.role.investor')}
                    </button>
                    <Link
                    to="/login"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center justify-between border-t border-gray-100 mt-1 pt-2">
                    
                      {t('auth.logout')}
                    </Link>
                  </div>
                </div>
              }
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-tez-gray hover:text-tez-slate rounded-md">
              
              {isMobileMenuOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {/* Mobile Search */}
            <div className="relative w-full mb-4 mt-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-tez-gray" />
              </div>
              <input
              type="text"
              placeholder={t('nav.search')}
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-tez-light text-sm placeholder-tez-gray focus:outline-none focus:ring-2 focus:ring-tez-emerald" />
            
            </div>

            {navLinks.map((link) =>
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === link.path ? 'bg-tez-light text-tez-emerald' : 'text-tez-slate hover:bg-tez-light'}`}>
            
                {link.label}
              </Link>
          )}

            {role === 'Business Owner' &&
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsAddBusinessOpen(true);
            }}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-tez-emerald text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
            
                <Plus className="h-4 w-4" />
                {t('nav.add_business')}
              </button>
          }

            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="flex items-center px-3">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-tez-light flex items-center justify-center">
                    <User className="h-6 w-6 text-tez-gray" />
                  </div>
                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-tez-slate">
                    John Doe
                  </div>
                  <div className="text-sm font-medium text-tez-gray">
                    {role}
                  </div>
                </div>
              </div>
              <div className="mt-3 px-2 space-y-1">
                <button
                onClick={() => {
                  setRole(role === 'Investor' ? 'Business Owner' : 'Investor');
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-tez-slate hover:bg-tez-light">
                
                  Switch to{' '}
                  {role === 'Investor' ?
                t('nav.role.business') :
                t('nav.role.investor')}
                </button>
                <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 mt-2">
                
                  {t('auth.logout')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      }

      {isAddBusinessOpen &&
      <AddBusinessModal onClose={() => setIsAddBusinessOpen(false)} />
      }
    </nav>);

}