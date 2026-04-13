import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ServerSidebar } from '../components/ServerSidebar';
import { ChannelList } from '../components/ChannelList';
import { MessageArea } from '../components/MessageArea';
import { MemberList } from '../components/MemberList';
import { AuthResponse } from '../models/Dto';

interface ChatPageProps {
  onLogout: () => void;
  currentUser: AuthResponse | null;
}
const SERVERS = [
{
  id: 'gaming',
  emoji: '🎮',
  name: 'Gaming Hub',
  color: '#6366f1'
},
{
  id: 'study',
  emoji: '📚',
  name: 'Study Group',
  color: '#f59e0b'
},
{
  id: 'couple',
  emoji: '💕',
  name: 'Couple Space',
  color: '#ec4899'
},
{
  id: 'stream',
  emoji: '🎬',
  name: 'Stream Squad',
  color: '#8b5cf6'
},
{
  id: 'aesthetic',
  emoji: '🌸',
  name: 'Aesthetic Lounge',
  color: '#f472b6'
}];

const CHANNEL_CATEGORIES = [
{
  name: 'Text Channels',
  channels: [
  {
    id: 'general',
    name: 'general',
    type: 'text' as const
  },
  {
    id: 'introductions',
    name: 'introductions',
    type: 'text' as const
  },
  {
    id: 'memes',
    name: 'memes',
    type: 'text' as const
  },
  {
    id: 'study-help',
    name: 'study-help',
    type: 'text' as const
  },
  {
    id: 'stream-links',
    name: 'stream-links',
    type: 'text' as const
  },
  {
    id: 'couple-corner',
    name: 'couple-corner',
    type: 'text' as const
  }]

},
{
  name: 'Voice Channels',
  channels: [
  {
    id: 'vc-lounge',
    name: 'Lounge',
    type: 'voice' as const
  },
  {
    id: 'vc-study',
    name: 'Study Room',
    type: 'voice' as const
  },
  {
    id: 'vc-gaming',
    name: 'Gaming',
    type: 'voice' as const
  }]

}];



const MEMBERS = [
{
  id: '1',
  avatar: '🌸',
  displayName: 'sakura_blossom',
  nameColor: '#f472b6',
  status: 'online' as const,
  customStatus: 'Playing Genshin Impact'
},
{
  id: '2',
  avatar: '🎮',
  displayName: 'gamer_boy99',
  nameColor: '#22d3ee',
  status: 'online' as const,
  customStatus: 'Streaming'
},
{
  id: '3',
  avatar: '📚',
  displayName: 'study_bunny',
  nameColor: '#c084fc',
  status: 'online' as const,
  customStatus: '📚 studying for finals'
},
{
  id: '4',
  avatar: '✨',
  displayName: 'pixel_princess',
  nameColor: '#fbbf24',
  status: 'online' as const,
  customStatus: '✨ vibing'
},
{
  id: '5',
  avatar: '⚔️',
  displayName: 'neon_knight',
  nameColor: '#34d399',
  status: 'online' as const,
  customStatus: 'In Voice: Lounge'
},
{
  id: '6',
  avatar: '☁️',
  displayName: 'cloud_nine',
  nameColor: '#94a3b8',
  status: 'offline' as const
},
{
  id: '7',
  avatar: '⭐',
  displayName: 'starlight_dreamer',
  nameColor: '#94a3b8',
  status: 'offline' as const
},
{
  id: '8',
  avatar: '🌙',
  displayName: 'midnight_coder',
  nameColor: '#94a3b8',
  status: 'offline' as const
}];

export function ChatPage({ onLogout, currentUser }: ChatPageProps) {
  // Helper function to get initials from display name
  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const [selectedServerId, setSelectedServerId] = useState('aesthetic');
  const [selectedChannelId, setSelectedChannelId] = useState('general');
  const [showMembers, setShowMembers] = useState(true);
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(() => {
    return localStorage.getItem('selectedFriendId');
  });
  const [selectedFriendName, setSelectedFriendName] = useState<string | null>(() => {
    return localStorage.getItem('selectedFriendName');
  });
  const [selectedFriendAvatar, setSelectedFriendAvatar] = useState<string | null>(() => {
    return localStorage.getItem('selectedFriendAvatar');
  });

  // Persist selected friend to localStorage
  useEffect(() => {
    if (selectedFriendId) {
      localStorage.setItem('selectedFriendId', selectedFriendId);
    } else {
      localStorage.removeItem('selectedFriendId');
    }
  }, [selectedFriendId]);

  useEffect(() => {
    if (selectedFriendName) {
      localStorage.setItem('selectedFriendName', selectedFriendName);
    } else {
      localStorage.removeItem('selectedFriendName');
    }
  }, [selectedFriendName]);

  useEffect(() => {
    if (selectedFriendAvatar) {
      localStorage.setItem('selectedFriendAvatar', selectedFriendAvatar);
    } else {
      localStorage.removeItem('selectedFriendAvatar');
    }
  }, [selectedFriendAvatar]);

  // Transform AuthResponse to ChannelList format
  const channelListUser = currentUser ? {
    avatar: getInitials(currentUser.displayName),
    username: currentUser.userName,
    status: 'Online'
  } : {
    avatar: '?',
    username: 'Guest',
    status: 'Offline'
  };
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      transition={{
        duration: 0.3
      }}
      className="h-screen w-full flex overflow-hidden bg-maji-medium">

      {/* Server sidebar - hidden on mobile */}
      <div className="hidden sm:flex">
        <ServerSidebar
          servers={SERVERS}
          selectedServerId={selectedServerId}
          onSelectServer={setSelectedServerId} />

      </div>

      {/* Channel list - hidden on small screens */}
      <div className="hidden md:flex">
        <ChannelList
          serverName="Aesthetic Lounge 🌸"
          categories={CHANNEL_CATEGORIES}
          selectedChannelId={selectedChannelId}
          onSelectChannel={(id) => {
            setSelectedChannelId(id);
            setSelectedFriendId(null);
          }}
          currentUser={channelListUser}
          onLogout={onLogout}
        />
      </div>

      {/* Message area - always visible */}
      {selectedFriendId ? (
        <MessageArea
          isDMMode={true}
          dmFriendId={selectedFriendId}
          dmFriendAvatar={selectedFriendAvatar || undefined}
          channelName={selectedFriendName || 'Direct Message'}
          showMembers={showMembers}
          onToggleMembers={() => setShowMembers(!showMembers)}
          currentUser={currentUser}
        />
      ) : (
        <MessageArea
          isDMMode={false}
          channelName="general"
          channelTopic="talk about anything aesthetic~ ✨"
          showMembers={showMembers}
          onToggleMembers={() => setShowMembers(!showMembers)}
          currentUser={currentUser}
        />
      )}


      {/* Member list - toggleable, hidden on smaller screens */}
      {showMembers && (
        <MemberList
          members={MEMBERS}
          onSelectMember={(memberId, memberName, avatarUrl) => {
            setSelectedFriendId(memberId);
            setSelectedFriendName(memberName);
            setSelectedFriendAvatar(avatarUrl || null);
          }}
        />
      )}
    </motion.div>);

}