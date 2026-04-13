import React, { useState } from 'react';
import {
  SparklesIcon,
  HeartIcon,
  EyeIcon,
  EyeOffIcon,
  MessageCircleIcon,
  RadioIcon,
  BookOpenIcon,
  MusicIcon } from
'lucide-react';
import { motion } from 'framer-motion';
import { loginUser } from '../services/auth';
import { AuthResponse } from '../models/Dto';
interface LoginPageProps {
  onNavigate: (view: 'register') => void;
  onLoginSuccess: (userData: AuthResponse) => void;
}
export function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const userData = await loginUser({
        email,
        password
      });

      onLoginSuccess(userData);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to login right now. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-maji-darkest">
      {/* ═══════════════════════════════════════════ */}
      {/* LEFT BANNER PANEL */}
      {/* ═══════════════════════════════════════════ */}
      <div
        className="relative lg:w-[55%] flex-shrink-0 overflow-hidden flex items-center justify-center px-6 py-12 lg:py-0"
        style={{
          background:
          'linear-gradient(135deg, #0a0a12 0%, #1a0a2e 25%, #2d1b4e 50%, #1a1a2e 75%, #12121f 100%)'
        }}>

        {/* Pink/fuchsia overlay gradient */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
            'radial-gradient(ellipse at 30% 50%, rgba(236, 72, 153, 0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(217, 70, 239, 0.1) 0%, transparent 50%)'
          }} />


        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />


        {/* ── Floating decorative elements ── */}
        <motion.div
          animate={{
            y: [-12, 12, -12],
            x: [-4, 4, -4]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-[8%] left-[12%] text-pink-400/20 text-4xl select-none pointer-events-none">

          ♡
        </motion.div>
        <motion.div
          animate={{
            y: [8, -10, 8]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5
          }}
          className="absolute top-[15%] right-[18%] text-fuchsia-400/15 text-2xl select-none pointer-events-none">

          ✦
        </motion.div>
        <motion.div
          animate={{
            y: [-6, 14, -6],
            rotate: [0, 10, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1
          }}
          className="absolute top-[35%] left-[8%] text-purple-400/15 text-xl select-none pointer-events-none">

          ✧
        </motion.div>
        <motion.div
          animate={{
            y: [10, -8, 10],
            x: [3, -3, 3]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.5
          }}
          className="absolute bottom-[25%] right-[10%] text-pink-300/20 text-3xl select-none pointer-events-none">

          ♡
        </motion.div>
        <motion.div
          animate={{
            y: [-8, 6, -8]
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2
          }}
          className="absolute bottom-[15%] left-[22%] text-purple-300/10 text-lg select-none pointer-events-none">

          ✦
        </motion.div>
        <motion.div
          animate={{
            y: [5, -12, 5],
            rotate: [0, -15, 0]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8
          }}
          className="absolute top-[60%] right-[25%] text-fuchsia-300/10 text-xl select-none pointer-events-none">

          ⋆
        </motion.div>
        <motion.div
          animate={{
            y: [-5, 8, -5]
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 3
          }}
          className="absolute top-[75%] left-[15%] text-pink-400/10 text-sm select-none pointer-events-none">

          ✧
        </motion.div>
        <motion.div
          animate={{
            y: [6, -9, 6],
            x: [-2, 5, -2]
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2.5
          }}
          className="absolute top-[10%] left-[45%] text-purple-400/10 text-2xl select-none pointer-events-none">

          ♡
        </motion.div>

        {/* ── Banner content ── */}
        <div className="relative z-10 text-center max-w-md">
          {/* Concentric glow rings */}
          <div className="relative mx-auto w-48 h-48 lg:w-56 lg:h-56 mb-10 hidden sm:flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.15, 0.25, 0.15]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute inset-0 rounded-full border border-pink-500/20"
              style={{
                boxShadow:
                '0 0 40px rgba(236, 72, 153, 0.08), inset 0 0 40px rgba(236, 72, 153, 0.05)'
              }} />

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.12, 0.2, 0.12]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5
              }}
              className="absolute inset-4 rounded-full border border-fuchsia-500/15"
              style={{
                boxShadow:
                '0 0 30px rgba(217, 70, 239, 0.06), inset 0 0 30px rgba(217, 70, 239, 0.04)'
              }} />

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.18, 0.1]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1
              }}
              className="absolute inset-8 rounded-full border border-purple-400/15"
              style={{
                boxShadow:
                '0 0 25px rgba(192, 132, 252, 0.05), inset 0 0 25px rgba(192, 132, 252, 0.03)'
              }} />

            {/* Center icon cluster */}
            <div className="relative flex items-center justify-center gap-3">
              <motion.div
                animate={{
                  y: [-3, 3, -3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}>

                <MessageCircleIcon className="w-7 h-7 text-pink-400/50" />
              </motion.div>
              <motion.div
                animate={{
                  y: [3, -3, 3]
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.3
                }}>

                <HeartIcon className="w-8 h-8 text-fuchsia-400/60" />
              </motion.div>
              <motion.div
                animate={{
                  y: [-2, 4, -2]
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6
                }}>

                <SparklesIcon className="w-7 h-7 text-purple-400/50" />
              </motion.div>
            </div>
          </div>

          {/* Branding */}
          <motion.div
            initial={{
              opacity: 0,
              y: 15
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}>

            <div className="inline-flex items-center gap-2.5 mb-4">
              <SparklesIcon className="w-7 h-7 text-pink-400" />
              <h1 className="font-heading text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                MajiChat
              </h1>
              <SparklesIcon className="w-7 h-7 text-purple-400" />
            </div>
          </motion.div>

          <motion.p
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.35
            }}
            className="text-slate-300 text-lg font-heading mb-3">

            Where your world connects~ ✨
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.5
            }}
            className="flex items-center justify-center gap-3 text-sm text-slate-500 mb-8">

            <span className="flex items-center gap-1.5">
              <MessageCircleIcon className="w-3.5 h-3.5" />
              Chat
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center gap-1.5">
              <RadioIcon className="w-3.5 h-3.5" />
              Stream
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center gap-1.5">
              <BookOpenIcon className="w-3.5 h-3.5" />
              Study
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center gap-1.5">
              <MusicIcon className="w-3.5 h-3.5" />
              Vibe
            </span>
          </motion.div>

          {/* Feature pills — desktop only */}
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 0.6,
              delay: 0.65
            }}
            className="hidden lg:flex flex-wrap justify-center gap-2">

            <span className="px-3 py-1 rounded-full text-xs font-medium bg-pink-500/10 text-pink-300/70 border border-pink-500/10">
              💕 Couples
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300/70 border border-purple-500/10">
              🎮 Gamers
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-fuchsia-500/10 text-fuchsia-300/70 border border-fuchsia-500/10">
              📚 Students
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-300/70 border border-violet-500/10">
              🎬 Streamers
            </span>
          </motion.div>

          {/* Bottom credit */}
          <motion.p
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 0.6,
              delay: 0.8
            }}
            className="absolute bottom-6 left-0 right-0 text-[11px] text-slate-700 hidden lg:block">

            Made with ♡ for dreamers
          </motion.p>
        </div>

        {/* Right edge separator glow line */}
        <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-transparent via-pink-500/20 to-transparent hidden lg:block" />
      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* RIGHT FORM PANEL */}
      {/* ═══════════════════════════════════════════ */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-10 py-10 lg:py-0 bg-maji-dark relative">
        {/* Subtle background orb */}
        <div
          className="absolute top-1/4 right-0 w-80 h-80 rounded-full opacity-30 pointer-events-none"
          style={{
            background:
            'radial-gradient(circle, rgba(236, 72, 153, 0.04) 0%, transparent 70%)'
          }} />


        <motion.div
          initial={{
            opacity: 0,
            x: 20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.15,
            ease: 'easeOut'
          }}
          className="w-full max-w-sm relative z-10">

          {/* Mobile-only small branding */}
          <div className="lg:hidden text-center mb-2">
            <div className="inline-flex items-center gap-1.5">
              <SparklesIcon className="w-4 h-4 text-pink-400" />
              <span className="font-heading text-lg font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                MajiChat
              </span>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-bold text-white mb-1.5">
              Welcome back~ ♡
            </h2>
            <p className="text-sm text-slate-500">
              We're so glad to see you again!
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">

                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-11 px-4 rounded-xl bg-maji-darkest border border-white/[0.06] text-sm text-white placeholder-slate-600 focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500/30 transition-all duration-200"
                placeholder="you@example.com" />

            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">

                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-11 px-4 pr-11 rounded-xl bg-maji-darkest border border-white/[0.06] text-sm text-white placeholder-slate-600 focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500/30 transition-all duration-200"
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
              <button
                type="button"
                className="text-xs text-pink-400/70 hover:text-pink-400 mt-2 transition-colors">

                Forgot your password?
              </button>
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{
                scale: 1.01
              }}
              whileTap={{
                scale: 0.98
              }}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-heading font-bold text-sm hover:from-pink-400 hover:to-fuchsia-400 transition-all duration-200 glow-pink-strong disabled:opacity-70 disabled:cursor-not-allowed">

              {isSubmitting ? 'Logging in...' : 'Log In'}
            </motion.button>

            {errorMessage &&
            <p className="text-sm text-red-400 mt-2">
                {errorMessage}
              </p>
            }
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-[11px] text-slate-600 uppercase tracking-wider">
              or
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Register link */}
          <p className="text-center text-sm text-slate-500">
            Need an account?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-pink-400 hover:text-pink-300 font-medium hover:underline transition-colors">

              Register
            </button>
          </p>

          {/* Decorative heart */}
          <div className="flex justify-center mt-6">
            <HeartIcon className="w-4 h-4 text-pink-500/20" />
          </div>
        </motion.div>
      </div>
    </div>);

}