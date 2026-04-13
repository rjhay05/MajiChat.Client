import { useState, useEffect, useRef, useCallback } from 'react';
import {
  HashIcon,
  SearchIcon,
  PinIcon,
  UsersIcon,
  UserPlusIcon,
  PaperclipIcon,
  SmileIcon,
  SendIcon,
  Loader2Icon } from
'lucide-react';
import { motion } from 'framer-motion';
import { MessageBubble } from './MessageBubble';
import { AddFriendModal } from './AddFriendModal';
import { FriendRequestsPanel } from './FriendRequestsPanel';
import { initializeSignalRConnection, getSignalRConnection, isSignalRConnected } from '../services/signalr';
import type { MessageDto, MessageInfoDto, AuthResponse } from '../models/Dto';
interface MessageAreaProps {
  isDMMode?: boolean;
  dmFriendId?: string;
  dmFriendAvatar?: string;
  channelName: string;
  channelTopic?: string;
  showMembers: boolean;
  onToggleMembers: () => void;
  currentUser?: AuthResponse | null;
}
export function MessageArea({
  isDMMode = false,
  dmFriendId: _dmFriendId,
  dmFriendAvatar,
  channelName,
  channelTopic,
  showMembers,
  onToggleMembers,
  currentUser
}: MessageAreaProps) {
  const [inputValue, setInputValue] = useState('');
  const [showAddFriendModal, setShowAddFriendModal] = useState(false);
  const [messages, setMessages] = useState<MessageDto[]>([]);
  const [isConnected, setIsConnected] = useState(() => isSignalRConnected());
  const [isSending, setIsSending] = useState(false);
  const [sentMessageIds, setSentMessageIds] = useState<Set<string>>(new Set());
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize SignalR on component mount
  useEffect(() => {
    const setupConnection = async () => {
      try {
        await initializeSignalRConnection();
        setIsConnected(true);
      } catch (err) {
        console.error('Failed to connect SignalR:', err);
        setIsConnected(false);
      }
    };

    setupConnection();
  }, []);

  // Setup message listener
  useEffect(() => {
    const connection = getSignalRConnection();
    if (!connection) return;

    const handleReceiveMessage = (messageInfo: MessageInfoDto) => {
      // Create a unique key for deduplication
      const messageKey = `${messageInfo.userId}-${messageInfo.content}-${messageInfo.timeStamp}`;
      
      // Only add if we haven't already sent this message optimistically
      if (!sentMessageIds.has(messageKey)) {
        const newMessage: MessageDto = {
          id: Date.now().toString(),
          senderId: messageInfo.userId,
          senderName: messageInfo.userName,
          senderAvatar: messageInfo.avatarUrl,
          receiverId: messageInfo.recipientId || '', // Get from backend message
          content: messageInfo.content, 
          timestamp: messageInfo.timeStamp,
          isRead: true
        };
        setMessages((prev) => [...prev, newMessage]);
      } else {
        // Remove from sent tracking so we can receive other messages from this sender
        setSentMessageIds((prev) => {
          const updated = new Set(prev);
          updated.delete(messageKey);
          return updated;
        });
      }
    };

    connection.on('ReceiveMessage', handleReceiveMessage);

    return () => {
      connection.off('ReceiveMessage', handleReceiveMessage);
    };
  }, [sentMessageIds]);

  // Load chat history when opening a DM
  useEffect(() => {
    if (!isDMMode || !_dmFriendId || !isConnected) return;

    const loadChatHistory = async () => {
      const connection = getSignalRConnection();
      if (!connection) return;

      setIsLoadingHistory(true);
      try {
        console.log('Loading chat history for friend:', _dmFriendId);
        const history = await connection.invoke<MessageInfoDto[]>('GetChatHistoryAsync', _dmFriendId, 50, 0);
        
        if (Array.isArray(history)) {
          // Convert MessageInfoDto to MessageDto
          const convertedMessages = history.map((msg) => ({
            id: `${msg.userId}-${msg.timeStamp}`,
            senderId: msg.userId,
            senderName: msg.userName,
            senderAvatar: msg.avatarUrl,
            receiverId: msg.recipientId || '',
            content: msg.content,
            timestamp: msg.timeStamp,
            isRead: true
          }));
          
          console.log('Chat history loaded:', convertedMessages.length, 'messages');
          setMessages(convertedMessages);
          
          // Clear sent message tracking for history
          setSentMessageIds(new Set());
        }
      } catch (err) {
        console.error('Error loading chat history:', err);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadChatHistory();
  }, [isDMMode, _dmFriendId, isConnected]);

  // Scroll to bottom when messages change
  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
    }, 0);
  }, [messages]);

  // Helper function to get initials from display name
  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  // Send message
  const handleSendMessage = useCallback(async () => {
    if (!inputValue.trim() || !isConnected || !currentUser) return;

    const connection = getSignalRConnection();
    if (!connection) return;

    // Create MessageInfoDto to match backend structure exactly
    const messageInfo: MessageInfoDto = {
      userId: currentUser.userId,
      recipientId: _dmFriendId,
      userName: currentUser.displayName,
      avatarUrl: getInitials(currentUser.displayName),
      content: inputValue, 
      timeStamp: new Date().toISOString()
    };

    // Create a unique key for deduplication
    const messageKey = `${messageInfo.userId}-${messageInfo.content}-${messageInfo.timeStamp}`;
    
    // Track this message so we don't duplicate it when we receive it back from backend
    setSentMessageIds((prev) => new Set(prev).add(messageKey));

    // Create MessageDto for local UI display
    const sentMessage: MessageDto = {
      id: Date.now().toString(),
      senderId: messageInfo.userId,
      senderName: messageInfo.userName,
      senderAvatar: messageInfo.avatarUrl,
      receiverId: _dmFriendId || '',
      content: messageInfo.content,
      timestamp: messageInfo.timeStamp,
      isRead: true
    };

    // Add message to UI immediately (optimistic update)
    setMessages((prev) => [...prev, sentMessage]);
    setInputValue('');

    // Send to backend via SignalR using the SendMessage method
    setIsSending(true);
    try {
      await connection.invoke('SendMessage', messageInfo);
    } catch (err) {
      console.error('Error sending message:', err);
      // Remove message from UI if send fails
      setMessages((prev) => prev.filter(msg => msg.id !== sentMessage.id));
      setInputValue(inputValue); // Restore input
      // Remove from sent tracking
      setSentMessageIds((prev) => {
        const updated = new Set(prev);
        updated.delete(messageKey);
        return updated;
      });
    } finally {
      setIsSending(false);
    }
  }, [inputValue, isConnected, currentUser, _dmFriendId]);

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-maji-medium">
      {/* Top bar */}
      <div className="h-12 px-4 flex items-center border-b border-white/[0.06] flex-shrink-0 gap-2">
        {isDMMode ? (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-semibold flex-shrink-0 overflow-hidden">
            {dmFriendAvatar ? (
              <img src={dmFriendAvatar} alt={channelName} className="w-full h-full object-cover" />
            ) : (
              <span>{getInitials(channelName)}</span>
            )}
          </div>
        ) : (
          <HashIcon className="w-5 h-5 text-slate-500 flex-shrink-0" />
        )}
        
        <h2 className="font-heading font-bold text-white text-[15px]">
          {channelName}
        </h2>

        {channelTopic && (
          <>
            <div className="w-px h-5 bg-white/[0.08] mx-2" />
            <p className="text-sm text-slate-500 truncate hidden sm:block">
              {channelTopic}
            </p>
          </>
        )}

        <div className="flex-1" />

        <div className="flex items-center gap-1">
          <button
            className="p-1.5 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors hidden sm:flex"
            aria-label="Pinned Messages">
            <PinIcon className="w-4 h-4" />
          </button>
          
          <button
            onClick={onToggleMembers}
            className={`p-1.5 rounded transition-colors hidden md:flex ${showMembers ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.08]'}`}
            aria-label="Toggle Member List">
            <UsersIcon className="w-4 h-4" />
          </button>
          
          <FriendRequestsPanel />
          
          <button
            onClick={() => setShowAddFriendModal(true)}
            className="p-1.5 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors hidden sm:flex"
            aria-label="Add Friend">
            <UserPlusIcon className="w-4 h-4" />
          </button>

          <div className="relative hidden sm:block">
            <SearchIcon className="w-4 h-4 text-slate-500 absolute left-2 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search"
              className="w-36 h-7 pl-7 pr-2 rounded bg-maji-darkest text-sm text-slate-300 placeholder-slate-600 border-none focus:ring-1 focus:ring-pink-500/30 transition-shadow" />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 bg-gradient-to-b from-maji-dark to-maji-medium rounded-lg mx-4 mb-4 shadow-inner">
        {isLoadingHistory ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex flex-col items-center gap-2">
              <Loader2Icon className="w-5 h-5 text-pink-500 animate-spin" />
              <p className="text-sm text-slate-500">Loading chat history...</p>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              {isConnected ? (
                <p className="text-sm text-slate-500">No messages yet. Start a conversation!</p>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Loader2Icon className="w-5 h-5 text-pink-500 animate-spin" />
                  <p className="text-sm text-slate-500">Connecting...</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <MessageBubble
                key={msg.id}
                avatar={''}
                username={msg.senderName}
                timestamp={msg.timestamp}
                content={msg.content}
                index={i}
                isCurrentUser={msg.senderId === currentUser?.userId}
                skipAnimation={true}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Message input */}
      <div className="px-4 pb-4 flex-shrink-0">
        <div className="flex items-center gap-2 bg-maji-light rounded-xl px-4 py-2.5 border border-white/[0.04] focus-within:border-pink-500/20 focus-within:glow-pink transition-shadow duration-200">
          <button
            className="text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0"
            aria-label="Attach file">

            <PaperclipIcon className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={isDMMode ? `Message @${channelName}...` : `Message #${channelName}`}
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 border-none focus:outline-none focus:ring-0"
            disabled={!isConnected}
          />

          <button
            className="text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0"
            aria-label="Emoji">

            <SmileIcon className="w-5 h-5" />
          </button>
          <motion.button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || !isConnected || isSending}
            whileHover={{
              scale: 1.1
            }}
            whileTap={{
              scale: 0.9
            }}
            className={`flex-shrink-0 transition-colors ${inputValue.trim() && isConnected ? 'text-pink-400 hover:text-pink-300' : 'text-slate-600'}`}
            aria-label="Send message">

            {isSending ? (
              <Loader2Icon className="w-5 h-5 animate-spin" />
            ) : (
              <SendIcon className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Add Friend Modal */}
      <AddFriendModal
        isOpen={showAddFriendModal}
        onClose={() => setShowAddFriendModal(false)}
      />
    </div>);

}