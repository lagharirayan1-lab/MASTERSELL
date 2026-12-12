import React, { useState } from 'react';
import type { UserAccount } from '../types/marketplace';
import { MaterialIcon } from './MaterialIcon';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (account: UserAccount) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [city, setCity] = useState<'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi'>('Lahore');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  const isSignup = authMode === 'signup';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const displayName =
      trimmedName || (trimmedContact.includes('@') ? trimmedContact.split('@')[0] : 'Verified User');
    const initials =
      displayName
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || 'MS';

    onLogin({
      name: displayName,
      initials,
      contact: trimmedContact,
      city,
    });
    setName('');
    setContact('');
    setPassword('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md"
    >
      <div className="w-full max-w-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-xs">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary font-headline text-title-md">
              M
            </span>
            <h3 id="auth-modal-title" className="font-headline text-title-lg text-light-on-surface">
              MASTER_SELL.PK Account
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            <MaterialIcon name="close" className="text-[22px]" />
          </button>
        </div>

        {/* Auth Tabs */}
        <div className="grid grid-cols-2 gap-gutter-xs p-gutter-xs rounded bg-light-surface-container-low">
          <button
            type="button"
            onClick={() => setAuthMode('login')}
            className={`py-gutter-xs rounded font-headline text-label-lg cursor-pointer transition-colors ${
              !isSignup
                ? 'bg-light-surface-container-lowest text-light-primary'
                : 'text-light-on-surface-variant'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('signup')}
            className={`py-gutter-xs rounded font-headline text-label-lg cursor-pointer transition-colors ${
              isSignup
                ? 'bg-light-surface-container-lowest text-light-primary'
                : 'text-light-on-surface-variant'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
          {isSignup && (
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="auth-name" className="font-label text-label-md text-light-on-surface">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required={isSignup}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ali Hamza"
                  className="h-10 px-gutter-sm rounded border border-light-outline text-body-md focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="auth-city" className="font-label text-label-md text-light-on-surface">
                  City
                </label>
                <select
                  id="auth-city"
                  value={city}
                  onChange={(e) =>
                    setCity(
                      e.target.value as 'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi',
                    )
                  }
                  className="h-10 px-gutter-sm rounded border border-light-outline text-body-md focus:border-light-primary focus:outline-none"
                >
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-phone" className="font-label text-label-md text-light-on-surface">
              Phone Number or Email
            </label>
            <input
              id="login-phone"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+92 300 1234567 or ali@email.pk"
              className="h-10 px-gutter-sm rounded border border-light-outline text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="font-label text-label-md text-light-on-surface"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className="text-body-sm text-light-primary hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-10 pl-gutter-sm pr-10 rounded border border-light-outline text-body-md focus:border-light-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <MaterialIcon
                  name={showPassword ? 'visibility_off' : 'visibility'}
                  className="text-[20px]"
                />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-gutter-sm mt-gutter-xs rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {isSignup ? 'Create MASTER_SELL.PK Account' : 'Login to MASTER_SELL.PK'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
