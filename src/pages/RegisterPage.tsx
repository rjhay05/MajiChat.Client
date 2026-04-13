import React, { useState } from 'react';
import { SparklesIcon, EyeIcon, EyeOffIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { registerUser } from '../services/auth';
interface RegisterPageProps {
  onNavigate: (view: 'login') => void;
}
export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [dobMonth, setDobMonth] = useState('');
  const [dobDay, setDobDay] = useState('');
  const [dobYear, setDobYear] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'];

  const days = Array.from(
    {
      length: 31
    },
    (_, i) => i + 1
  );
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    {
      length: 100
    },
    (_, i) => currentYear - i
  );
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage('Password and confirm password do not match.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const dateOfBirth = dobYear && dobMonth && dobDay ? `${dobYear}-${dobMonth.padStart(2, '0')}-${dobDay.padStart(2, '0')}` : undefined;

      const registered = await registerUser({
        email,
        password,
        confirmPassword,
        username,
        displayName,
        dateOfBirth
      });

      if (registered) {
        onNavigate('login');
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to register right now. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };
  const selectClasses =
    'h-11 px-3 rounded-xl bg-maji-darkest border border-white/[0.06] text-sm text-white focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500/30 transition-all duration-200 appearance-none cursor-pointer';
  const inputClasses =
    'w-full h-11 px-4 rounded-xl bg-maji-darkest border border-white/[0.06] text-sm text-white placeholder-slate-600 focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500/30 transition-all duration-200';
  return (
    <div className="auth-bg min-h-screen w-full flex items-center justify-center px-4 py-8">
      {/* Floating decorative elements */}
      <motion.div
        animate={{
          y: [-6, 8, -6]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-[12%] right-[12%] text-pink-500/15 text-2xl select-none pointer-events-none hidden md:block">

        ♡
      </motion.div>
      <motion.div
        animate={{
          y: [5, -8, 5]
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5
        }}
        className="absolute bottom-[15%] right-[20%] text-purple-400/15 text-xl select-none pointer-events-none hidden md:block">

        ✦
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
          scale: 0.98
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }}
        transition={{
          duration: 0.5,
          ease: 'easeOut'
        }}
        className="w-full max-w-md">

        <div className="bg-maji-dark/80 backdrop-blur-xl rounded-2xl border border-white/[0.06] p-8 glow-purple relative overflow-hidden">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />

          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 mb-2">
              <h1 className="font-heading text-2xl font-bold bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                Create an account
              </h1>
              <SparklesIcon className="w-5 h-5 text-fuchsia-400" />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">

                Email <span className="text-pink-400">*</span>
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputClasses}
                placeholder="you@example.com" />

            </div>

            <div>
              <label
                htmlFor="reg-displayname"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">

                Display Name <span className="text-pink-400">*</span>
              </label>
              <input
                id="reg-displayname"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                className={inputClasses}
                placeholder="How others see you~" />

            </div>

            <div>
              <label
                htmlFor="reg-username"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">

                Username <span className="text-pink-400">*</span>
              </label>
              <input
                id="reg-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className={inputClasses}
                placeholder="your_unique_handle" />

            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">

                Password <span className="text-pink-400">*</span>
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`${inputClasses} pr-11`}
                  placeholder="••••••••" />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}>

                  {showPassword ?
                    <EyeOffIcon className="w-4 h-4" /> :

                    <EyeIcon className="w-4 h-4" />
                  }
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-confirm"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">

                Confirm Password <span className="text-pink-400">*</span>
              </label>
              <input
                id="reg-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className={inputClasses}
                placeholder="••••••••" />

            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Date of Birth <span className="text-pink-400">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={dobMonth}
                  onChange={(e) => setDobMonth(e.target.value)}
                  className={selectClasses}
                  required
                  aria-label="Month">

                  <option value="" disabled>
                    Month
                  </option>
                  {months.map((m, i) =>
                    <option key={m} value={String(i + 1)}>
                      {m}
                    </option>
                  )}
                </select>
                <select
                  value={dobDay}
                  onChange={(e) => setDobDay(e.target.value)}
                  className={selectClasses}
                  required
                  aria-label="Day">

                  <option value="" disabled>
                    Day
                  </option>
                  {days.map((d) =>
                    <option key={d} value={String(d)}>
                      {d}
                    </option>
                  )}
                </select>
                <select
                  value={dobYear}
                  onChange={(e) => setDobYear(e.target.value)}
                  className={selectClasses}
                  required
                  aria-label="Year">

                  <option value="" disabled>
                    Year
                  </option>
                  {years.map((y) =>
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  )}
                </select>
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative mt-0.5">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="sr-only peer"
                  required />

                <div className="w-4 h-4 rounded border border-white/[0.15] bg-maji-darkest peer-checked:bg-pink-500 peer-checked:border-pink-500 transition-all duration-150 flex items-center justify-center">
                  {agreedToTerms &&
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}>

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7" />

                    </svg>
                  }
                </div>
              </div>
              <span className="text-xs text-slate-500 leading-relaxed">
                I have read and agree to MajiChat's{' '}
                <span className="text-pink-400 hover:underline cursor-pointer">
                  Terms of Service
                </span>{' '}
                and{' '}
                <span className="text-pink-400 hover:underline cursor-pointer">
                  Privacy Policy
                </span>
              </span>
            </label>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{
                scale: 1.01
              }}
              whileTap={{
                scale: 0.98
              }}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white font-heading font-bold text-sm hover:from-fuchsia-400 hover:to-purple-400 transition-all duration-200 glow-purple disabled:opacity-70 disabled:cursor-not-allowed">

              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </motion.button>

            {errorMessage &&
              <p className="text-sm text-red-400 mt-2">
                {errorMessage}
              </p>
            }
          </form>

          {/* Login link */}
          <p className="text-sm text-slate-500 mt-5">
            <button
              onClick={() => onNavigate('login')}
              className="text-pink-400 hover:text-pink-300 font-medium hover:underline transition-colors">

              Already have an account?
            </button>
          </p>
        </div>
      </motion.div>
    </div>);

}