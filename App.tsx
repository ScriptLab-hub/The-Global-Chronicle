
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import GitHubIcon from './components/icons/GitHubIcon';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import ProtectedRoute from './components/ProtectedRoute';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="bg-stone-50 min-h-screen font-sans text-gray-800 flex flex-col">
          <Header />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly={true}><AdminPage /></ProtectedRoute>
                } 
              />
            </Routes>
          </div>
          <footer className="text-center py-6 mt-12 border-t border-gray-200">
            <div className="container mx-auto flex flex-col items-center gap-4">
              <a
                href="https://github.com/google-gemini/gemini-times-react"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-900 transition-colors duration-300 shadow-md"
              >
                <GitHubIcon />
                View Source on GitHub
              </a>
              <p className="text-gray-500">&copy; {new Date().getFullYear()} The Global Chronicle. All rights reserved.</p>
              <p className="text-sm text-gray-400">Created by Kamran Zafar as a SMIT assignment.</p>
            </div>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;