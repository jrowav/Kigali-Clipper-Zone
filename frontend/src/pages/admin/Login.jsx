import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Scissors, LogIn } from 'lucide-react';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(username, password);
      if (result.success) {
        navigate('/admin');
      } else {
        setError(result.message || 'Invalid credentials');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--color-admin-bg))] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-gold/10 border border-primary-gold/30 rounded-full mb-4">
            <Scissors className="text-primary-gold" size={28} />
          </div>
          <h1 className="font-display text-3xl text-primary-white font-bold tracking-wider">
            KCZ ADMIN
          </h1>
          <p className="text-primary-gray text-sm mt-1">Kigali Clipper Zone · Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[rgb(var(--color-admin-card))] border border-[rgb(var(--color-admin-border))] p-8 space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
              Username / Email
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm"
              placeholder="Enter username"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[1.5px] text-primary-gray mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[rgb(var(--color-admin-bg))] border border-[rgb(var(--color-admin-border))] text-primary-white focus:outline-none focus:border-primary-gold transition-colors text-sm"
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-gold text-primary-black py-3 font-bold uppercase tracking-[2px] text-sm 
                       border border-primary-gold transition-all duration-300 hover:bg-transparent hover:text-primary-gold
                       flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Signing In...
              </>
            ) : (
              <>
                <LogIn size={16} />
                Sign In
              </>
            )}
          </button>
        </form>

        <p className="text-center mt-6">
          <a href="/" className="text-primary-gray text-xs hover:text-primary-gold transition-colors">
            ← Back to Website
          </a>
        </p>
      </div>
    </div>
  );
}
