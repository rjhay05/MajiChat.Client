import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BellIcon,
  CheckIcon,
  XIcon,
  Loader2Icon,
} from 'lucide-react';
import {
  getFriendRequests,
  acceptFriendRequest,
  rejectFriendRequest,
} from '../services/user';
import type { FriendRequest } from '../models/Dto';

interface FriendRequestsPanelProps {
  onRequestAccepted?: () => void;
}

export function FriendRequestsPanel({
  onRequestAccepted,
}: FriendRequestsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Load friend requests when panel opens
  useEffect(() => {
    if (isOpen) {
      loadRequests();
    }
  }, [isOpen]);

  const loadRequests = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getFriendRequests();
      setFriendRequests(data);
      console
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load requests';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    setProcessingId(requestId);
    try {
      await acceptFriendRequest(requestId);
      setFriendRequests((prev) => prev.filter((req) => req.id !== requestId));
      onRequestAccepted?.();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to accept request';
      setError(message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleRejectRequest = async (requestId: string) => {
    setProcessingId(requestId);
    try {
      await rejectFriendRequest(requestId);
      setFriendRequests((prev) => prev.filter((req) => req.id !== requestId));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to reject request';
      setError(message);
    } finally {
      setProcessingId(null);
    }
  };

  const pendingCount = friendRequests.filter(
    (req) => req.status === 'pending'
  ).length;

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors hidden sm:flex relative"
        aria-label="Friend Requests"
        title="Friend Requests"
      >
        <BellIcon className="w-4 h-4" />
        {pendingCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-semibold text-white"
          >
            {pendingCount}
          </motion.div>
        )}
      </button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-80 bg-maji-dark border border-white/[0.08] rounded-xl shadow-xl z-50"
            >
              {/* Header */}
              <div className="flex items-center justify-between h-12 px-4 border-b border-white/[0.06]">
                <h3 className="text-sm font-bold text-white">Friend Requests</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <div className="max-h-96 overflow-y-auto">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2Icon className="w-5 h-5 text-pink-500 animate-spin" />
                  </div>
                ) : error ? (
                  <div className="p-4 text-center">
                    <p className="text-sm text-red-400 mb-3">{error}</p>
                    <button
                      onClick={loadRequests}
                      className="text-xs text-pink-400 hover:text-pink-300 transition-colors"
                    >
                      Try again
                    </button>
                  </div>
                ) : friendRequests.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-sm text-slate-500">
                      No pending friend requests
                    </p>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {friendRequests.map((request) => (
                      <motion.div
                        key={request.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center gap-3 p-3 border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                      >
                        {/* Avatar */}
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-lg font-semibold flex-shrink-0">
                          {request.senderAvatar ||
                            request.senderDisplayName[0].toUpperCase()}
                        </div>

                        {/* User Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-white truncate">
                            {request.senderDisplayName}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            @{request.senderUserName}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleAcceptRequest(request.id)
                            }
                            disabled={processingId === request.id}
                            className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 hover:text-emerald-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Accept request"
                            title="Accept"
                          >
                            {processingId === request.id ? (
                              <Loader2Icon className="w-4 h-4 animate-spin" />
                            ) : (
                              <CheckIcon className="w-4 h-4" />
                            )}
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleRejectRequest(request.id)
                            }
                            disabled={processingId === request.id}
                            className="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Reject request"
                            title="Reject"
                          >
                            <XIcon className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
