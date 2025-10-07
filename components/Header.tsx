
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginModal from './LoginModal';
import RegisterModal from './RegisterModal';

const Header = () => {
  const { user, logout } = useAuth();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setRegisterModalOpen] = useState(false);
  const currentDate = useMemo(() =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
  []);

  return (
    <>
      <header className="bg-white border-b-2 border-gray-900 py-4 relative">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="text-left">
            {/* This can be a placeholder or a small logo */}
          </div>
          <div className="text-center">
            <h1 className="text-5xl font-bold font-serif tracking-wider text-gray-900">
              The Global Chronicle
            </h1>
            <p className="text-md text-gray-600 mt-1">Unbiased Reporting for a Modern World</p>
            <p className="text-xs text-gray-500 mt-2 font-sans uppercase tracking-widest">
              {currentDate}
            </p>
          </div>
          <div className="text-right">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="font-semibold">Welcome, {user.username}</span>
                {user.role === 'admin' && (
                  <Link to="/admin" className="bg-sky-500 text-white px-4 py-2 rounded-md hover:bg-sky-600 transition">Admin Dashboard</Link>
                )}
                <button onClick={logout} className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition">Logout</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => setLoginModalOpen(true)} className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-900 transition">Login</button>
                <button onClick={() => setRegisterModalOpen(true)} className="border border-gray-800 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-100 transition">Register</button>
              </div>
            )}
          </div>
        </div>
      </header>
      {isLoginModalOpen && <LoginModal onClose={() => setLoginModalOpen(false)} onSwitchToRegister={() => { setLoginModalOpen(false); setRegisterModalOpen(true); }} />}
      {isRegisterModalOpen && <RegisterModal onClose={() => setRegisterModalOpen(false)} onSwitchToLogin={() => { setRegisterModalOpen(false); setLoginModalOpen(true); }} />}
    </>
  );
};

export default Header;
