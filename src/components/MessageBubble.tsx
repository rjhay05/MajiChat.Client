import { motion } from 'framer-motion';

// Helper function to get initials from name
const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0][0].toUpperCase();
};

interface MessageBubbleProps {
  avatar: string;
  username: string;
  timestamp: string;
  content: string;
  index?: number;
  isCurrentUser?: boolean;
  skipAnimation?: boolean;
}

export function MessageBubble({
  avatar,
  username,
  timestamp,
  content,
  index = 0,
  isCurrentUser = false,
  skipAnimation = false
}: MessageBubbleProps) {
  // Format timestamp
  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } catch {
      return '';
    }
  };

  return (
    <motion.div
      initial={skipAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: skipAnimation ? 0 : 0.25,
        delay: skipAnimation ? 0 : index * 0.02
      }}
      className={`group flex items-end gap-2 px-4 py-1 ${
        isCurrentUser ? 'justify-end' : 'justify-start'
      }`}>

      {/* Avatar - Only show for other users */}
      {!isCurrentUser && (
        <div className="flex-shrink-0 mb-0.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-semibold text-white select-none">
            {avatar || getInitials(username)}
          </div>
        </div>
      )}

      {/* Message Bubble */}
      <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}>
        {/* Username and timestamp on hover */}
        <div className={`flex items-center gap-2 px-3 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-xs ${
          isCurrentUser ? 'flex-row-reverse' : ''
        }`}>
          <span className="text-slate-400">{formatTime(timestamp)}</span>
          <span className="text-slate-500 font-medium">{username}</span>
        </div>

        {/* Bubble Content */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={`px-4 py-2.5 rounded-2xl max-w-xs lg:max-w-md xl:max-w-lg word-break ${
            isCurrentUser
              ? 'bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-br-md shadow-lg'
              : 'bg-slate-700 text-slate-100 rounded-bl-md'
          }`}>
          <p className="text-[15px] leading-relaxed break-words">
            {content}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}