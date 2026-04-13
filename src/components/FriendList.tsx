import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2Icon, MessageCircleIcon } from 'lucide-react';
import { getFriends } from '../services/user';
import { getSignalRConnection, initializeSignalRConnection } from '../services/signalr';
import type { Friend } from '../models/Dto';

interface FriendListProps {
  onSelectFriend?: (friendId: string, friendName?: string, avatarUrl?: string) => void;
}

export function FriendList({ onSelectFriend }: FriendListProps) {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFriends();
  }, []);

  // Setup SignalR event listeners for real-time friend status updates
  useEffect(() => {
    const setupSignalRListeners = async () => {
      try {
        let connection = getSignalRConnection();
        if (!connection) {
          connection = await initializeSignalRConnection();
        }

        // Listen for friend coming online
        connection.on('UserOnline', (userId: string) => {
          console.log('Friend online:', userId);
          setFriends(prev =>
            prev.map(friend =>
              friend.id === userId ? { ...friend, status: 'online' as const } : friend
            )
          );
        });

        // Listen for friend going offline
        connection.on('UserOffline', (userId: string) => {
          console.log('Friend offline:', userId);
          setFriends(prev =>
            prev.map(friend =>
              friend.id === userId ? { ...friend, status: 'offline' as const } : friend
            )
          );
        });
      } catch (err) {
        console.error('SignalR setup error:', err);
      }
    };

    setupSignalRListeners();

    // Cleanup listeners on unmount
    return () => {
      const connection = getSignalRConnection();
      if (connection) {
        connection.off('UserOnline');
        connection.off('UserOffline');
      }
    };
  }, []);

  const loadFriends = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getFriends();
      setFriends(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load friends';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to get initials from display name
  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const onlineFriends = friends.filter((f) => f.status === 'online');
  const offlineFriends = friends.filter((f) => f.status === 'offline');

  return (
    <div className="w-60 flex-shrink-0 bg-maji-dark flex flex-col h-full">
      {/* Header */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-white/[0.06] flex-shrink-0">
        <h2 className="font-heading font-bold text-[15px] text-white truncate">
          Friends
        </h2>
        <span className="text-xs text-slate-500 bg-maji-darkest px-2 py-1 rounded-full">
          {friends.length}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto py-3 px-2">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2Icon className="w-5 h-5 text-pink-500 animate-spin" />
          </div>
        ) : error ? (
          <div className="p-4 text-center">
            <p className="text-sm text-red-400 mb-3">{error}</p>
            <button
              onClick={loadFriends}
              className="text-xs text-pink-400 hover:text-pink-300 transition-colors"
            >
              Try again
            </button>
          </div>
        ) : friends.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-slate-500">
              No friends yet. Add some friends!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Online Friends */}
            {onlineFriends.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 px-1 mb-2">
                  Online - {onlineFriends.length}
                </p>
                <AnimatePresence mode="popLayout">
                  {onlineFriends.map((friend) => (
                    <motion.button
                      key={friend.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      onClick={() => onSelectFriend?.(friend.id, friend.displayName, friend.avatar)}
                      className="w-full flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/[0.08] transition-colors group"
                    >
                      {/* Avatar */}
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-sm font-semibold flex-shrink-0 relative">
                        {friend.avatar || getInitials(friend.displayName)}
                        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-maji-dark" />
                      </div>

                      {/* User Info */}
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-semibold text-white truncate">
                          {friend.displayName}
                        </p>
                        <p className="text-xs text-emerald-400 truncate">
                          Online
                        </p>
                      </div>

                      {/* Message Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectFriend?.(friend.id, friend.displayName, friend.avatar);
                        }}
                        className="p-1.5 rounded opacity-0 group-hover:opacity-100 transition-all text-slate-400 hover:text-slate-200 hover:bg-white/[0.08]"
                        aria-label="Message"
                      >
                        <MessageCircleIcon className="w-4 h-4" />
                      </button>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Offline Friends */}
            {offlineFriends.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 px-1 mb-2">
                  Offline - {offlineFriends.length}
                </p>
                <AnimatePresence mode="popLayout">
                  {offlineFriends.map((friend) => (
                    <motion.button
                      key={friend.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      onClick={() => onSelectFriend?.(friend.id, friend.displayName, friend.avatar)}
                      className="w-full flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/[0.08] transition-colors group opacity-60"
                    >
                      {/* Avatar */}
                      <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {friend.avatar || getInitials(friend.displayName)}
                      </div>

                      {/* User Info */}
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-semibold text-white truncate">
                          {friend.displayName}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          Offline
                        </p>
                      </div>

                      {/* Message Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectFriend?.(friend.id, friend.displayName, friend.avatar);
                        }}
                        className="p-1.5 rounded opacity-0 group-hover:opacity-100 transition-all text-slate-400 hover:text-slate-200 hover:bg-white/[0.08]"
                        aria-label="Message"
                      >
                        <MessageCircleIcon className="w-4 h-4" />
                      </button>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
