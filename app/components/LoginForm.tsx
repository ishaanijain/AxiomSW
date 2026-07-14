'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = async () => {
    if (!password) {
      setError('Please enter the password');
      return;
    }

    setError('');
    setLoading(true);

    try {
      console.log('Attempting authentication with password:', password);
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
        credentials: 'include',
      });

      console.log('Auth response:', response.status);
      const data = await response.json();
      console.log('Auth response data:', data);

      if (response.ok) {
        console.log('Auth successful, navigating to /assess');
        await new Promise(resolve => setTimeout(resolve, 200));
        router.push('/assess');
      } else {
        setError(data.error || 'Invalid password');
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleClick();
    }
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <div>
        <label htmlFor="password" className="block text-sm font-semibold text-blue-900 dark:text-blue-100">
          Access Password
        </label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => {
            console.log('Password changed:', e.target.value);
            setPassword(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter password"
          disabled={loading}
          className="mt-2 w-full px-4 py-3 rounded-lg border-2 border-blue-300 bg-white text-blue-900 placeholder-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/30 dark:border-blue-600 dark:bg-blue-900/20 dark:text-blue-100 dark:placeholder-blue-300 disabled:opacity-50"
        />
      </div>

      {error && (
        <div className="rounded-lg bg-red-100 border border-red-300 p-4 text-sm text-red-800 dark:bg-red-900/30 dark:border-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="w-full rounded-lg bg-gradient-to-r from-blue-400 to-blue-500 px-4 py-3 font-semibold text-white hover:from-blue-500 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 disabled:opacity-50 transition-all"
      >
        {loading ? 'Authenticating...' : 'Enter'}
      </button>
    </div>
  );
}
