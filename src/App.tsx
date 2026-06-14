import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { RoleProvider } from './contexts/RoleContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Main } from './pages/Main';
import { StubPage } from './pages/StubPage';
import { OpportunityDetail } from './pages/OpportunityDetail';
import { Investments } from './pages/Investments';
import { Ratings } from './pages/Ratings';
import { Profile } from './pages/Profile';
import { BusinessProfit } from './pages/BusinessProfit';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
// Import useScreenInit to wire up the orchestration agent's screen tracking
import { useScreenInit } from './useScreenInit';
import { useLocation } from 'react-router-dom';
function AppContent() {
  useScreenInit(); // Initialize screen tracking
  const location = useLocation();
  // Hide Navbar and Footer on auth pages
  const isAuthPage =
  location.pathname === '/login' || location.pathname === '/signup';
  return (
    <div className="min-h-screen flex flex-col font-sans bg-tez-light">
      {!isAuthPage && <Navbar />}
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/business" element={<BusinessProfit />} />
          <Route path="/ratings" element={<Ratings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/opportunity/:id" element={<OpportunityDetail />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>);

}
export function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <RoleProvider>
          <AppContent />
        </RoleProvider>
      </LanguageProvider>
    </BrowserRouter>);

}