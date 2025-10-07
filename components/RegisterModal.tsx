import React, { useState } from 'react';
import { registerUser } from '../services/authService';
import CloseIcon from './icons/CloseIcon';

interface RegisterModalProps {
  onClose: () => void;
  onSwitchToLogin: () => void;
}

const RegisterModal: React.FC<RegisterModalProps> = ({ onClose, onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSuccess(false);
    try {
      await registerUser(username, password);
      setIsSuccess(true);
      // Switch to the login modal after a short delay
      setTimeout(() => {
        onSwitchToLogin();
      }, 2000); // 2-second delay
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800"><CloseIcon /></button>
        <h2 className="text-2xl font-bold text-center mb-6">Create a New Account</h2>
        {isSuccess ? (
          <div className="text-center">
            <p className="text-green-600 font-semibold text-lg">Registration Successful!</p>
            <p className="text-gray-600 mt-2">You will now be redirected to the login page.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reg-username">Username</label>
              <input type="text" id="reg-username" value={username} onChange={(e) => setUsername(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reg-password">Password</label>
              <input type="password" id="reg-password" value={password} onChange={(e) => setPassword(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" required />
              {error && (
                <p className="text-red-500 text-xs italic">{error}</p>
              )}
            </div>
            <div className="flex items-center justify-between">
              <button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                Register
              </button>
              <button type="button" onClick={onSwitchToLogin} className="inline-block align-baseline font-bold text-sm text-gray-600 hover:text-gray-800">
                Already have an account?
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default RegisterModal;