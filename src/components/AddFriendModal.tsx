import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  XIcon,
  UserPlusIcon,
  CheckIcon,
  UserCheckIcon,
} from 'lucide-react';
import { searchUsers, sendFriendRequest } from '../services/user';
import type { UserSearchResult } from '../models/Dto';

interface AddFriendModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestSent?: () => void;
}

export function AddFriendModal({
  isOpen,
  onClose,
  onRequestSent,
}: AddFriendModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<UserSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    setError('');

    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const searchResults = await searchUsers(query);
      setResults(searchResults);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Search failed';
      setError(message);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSendRequest = async (userId: string) => {
    if (sentRequests.has(userId) || loadingId) return;

    setLoadingId(userId);
    try {
      await sendFriendRequest(userId);
      setSentRequests((prev) => new Set(prev).add(userId));
      onRequestSent?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send request';
      setError(message);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
          >
            <div className="w-full max-w-sm bg-maji-dark rounded-xl border border-white/[0.08] shadow-2xl overflow-hidden pointer-events-auto">
              {/* Header */}
              <div className="flex items-center justify-between h-14 px-6 border-b border-white/[0.06]">
                <h2 className="text-lg font-bold text-white">Add Friend</h2>
                <button
                  onClick={onClose}
                  className="p-1 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors"
                  aria-label="Close"
                >
                  <XIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Search Input */}
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by username..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full h-10 pl-10 pr-4 rounded-lg bg-maji-darkest border border-white/[0.08] text-white placeholder-slate-600 focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/30 transition-all"
                />
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}

              {/* Search Results */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {isSearching ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-5 h-5 rounded-full border-2 border-slate-500 border-t-pink-500 animate-spin" />
                  </div>
                ) : results.length === 0 && searchQuery ? (
                  <div className="text-center py-8 text-slate-500">
                    No users found
                  </div>
                ) : results.length > 0 ? (
                  results.map((user) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                    >
                      {/* Avatar */}
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-lg font-semibold flex-shrink-0">
                        {user.avatar || user.displayName[0].toUpperCase()}
                      </div>

                      {/* User Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {user.displayName}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          @{user.userName}
                        </p>
                      </div>

                      {/* Status & Action */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            user.status === 'online'
                              ? 'bg-emerald-400'
                              : user.status === 'idle'
                              ? 'bg-yellow-400'
                              : 'bg-slate-600'
                          }`}
                        />

                        {user.isFriend ? (
                          <button
                            disabled
                            className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 cursor-default"
                            title="Already friends"
                          >
                            <UserCheckIcon className="w-4 h-4" />
                          </button>
                        ) : sentRequests.has(user.id) ? (
                          <button
                            disabled
                            className="p-2 rounded-lg bg-blue-500/10 text-blue-400 cursor-default"
                            title="Request sent"
                          >
                            <CheckIcon className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleSendRequest(user.id)}
                            disabled={loadingId === user.id}
                            className="p-2 rounded-lg bg-pink-500/20 hover:bg-pink-500/30 text-pink-400 hover:text-pink-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Send friend request"
                          >
                            {loadingId === user.id ? (
                              <div className="w-4 h-4 rounded-full border border-pink-400 border-t-transparent animate-spin" />
                            ) : (
                              <UserPlusIcon className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    Start typing to search for users
                  </div>
                )}
              </div>
            </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
