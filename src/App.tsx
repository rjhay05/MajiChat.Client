import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ChatPage } from './pages/ChatPage';
import { getAuthToken, setAuthToken, clearAuthToken, getUserData, setUserData, clearUserData } from './services/auth';
import { AuthResponse } from './models/Dto';
type View = 'login' | 'register' | 'chat';
export function App() {
  const [authToken, setAuthTokenState] = useState<string | null>(() => getAuthToken());
  const [currentUser, setCurrentUserState] = useState<AuthResponse | null>(() => getUserData());
  const [currentView, setCurrentView] = useState<View>(() => authToken ? 'chat' : 'login');

  useEffect(() => {
    if (!authToken && currentView === 'chat') {
      setCurrentView('login');
    }
  }, [authToken, currentView]);

  const handleLoginSuccess = (userData: AuthResponse) => {
    setAuthToken(userData.token);
    setAuthTokenState(userData.token);
    setUserData(userData);
    setCurrentUserState(userData);
    setCurrentView('chat');
  };

  const handleLogout = () => {
    clearAuthToken();
    clearUserData();
    setAuthTokenState(null);
    setCurrentUserState(null);
    setCurrentView('login');
  };

  return (
    <div className="min-h-screen w-full bg-maji-darkest font-body">
      <AnimatePresence mode="wait">
        {currentView === 'login' &&
          <motion.div
            key="login"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            transition={{
              duration: 0.25
            }}>

            <LoginPage
              onNavigate={(view) => setCurrentView(view)}
              onLoginSuccess={handleLoginSuccess}
            />
          </motion.div>
        }

        {currentView === 'register' &&
          <motion.div
            key="register"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            transition={{
              duration: 0.25
            }}>

            <RegisterPage
              onNavigate={(view) => setCurrentView(view)}
            />
          </motion.div>
        }

        {currentView === 'chat' &&
          <motion.div
            key="chat"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            transition={{
              duration: 0.25
            }}
            className="h-screen">

            <ChatPage onLogout={handleLogout} currentUser={currentUser} />
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}