import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon } from 'lucide-react';
import * as signalR from '@microsoft/signalr';
import { getAuthToken } from '../services/auth';

interface OnlineFriend {
  id: string;
  displayName: string;
  avatarUrl: string;
  status: 'online' | 'offline';
}

interface MemberListProps {
  members?: any[];
  onSelectMember?: (memberId: string, memberName: string, avatarUrl?: string) => void;
}

export function MemberList({ members: _members, onSelectMember }: MemberListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [signalRConnection, setSignalRConnection] = useState<any>(null);
  const [onlineFriends, setOnlineFriends] = useState<OnlineFriend[]>([]);
  const [loading, setLoading] = useState(true);

  const filtered = onlineFriends.filter((m) =>
    m.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Helper function to get initials from display name
  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  useEffect(() => {
    const newConnection = new signalR.HubConnectionBuilder()
    .withUrl('https://localhost:7089/chat-hub', {
      accessTokenFactory: () => {
        const currentToken = getAuthToken();
        return currentToken || ''
      }
    })
    .withAutomaticReconnect()
    .build();

    setSignalRConnection(newConnection);
  }, []);

  useEffect(()=> {
    if (signalRConnection) {
      signalRConnection.start()
      .then(() => {
        console.log('SignalR Connected.');
        // Fetch online friends on connection
        signalRConnection.invoke('GetOnlineFriendsAsync')
          .then((friends: OnlineFriend[]) => {
            setOnlineFriends(friends);
            setLoading(false);
          })
          .catch((err: any) => {
            console.error('Error fetching online friends:', err);
            setLoading(false);
          });

        // Listen for friend coming online
        signalRConnection.on('UserOnline', (_userId: string) => {

          signalRConnection.invoke('GetOnlineFriendsAsync')
            .then((friends: OnlineFriend[]) => {
              setOnlineFriends(friends);
            });
        });

        // Listen for friend going offline
        signalRConnection.on('UserOffline', (_userId: string) => {
          setOnlineFriends(prev => prev.filter(f => f.id !== _userId));
        });
      })
      .catch((err: any) => console.error('SignalR connection error:', err));
    }

    return () => {
      if (signalRConnection) {
        signalRConnection.off('UserOnline');
        signalRConnection.off('UserOffline');
      }
    };
  }, [signalRConnection]);


  return (
    <div className="w-60 flex-shrink-0 bg-maji-dark overflow-y-auto flex flex-col hidden lg:flex">
      {/* Search */}
      <div className="p-4 flex-shrink-0 border-b border-white/[0.06]">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-maji-darkest border border-white/[0.08] rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-500/50 transition-colors"
          />
        </div>
      </div>

      {/* Members */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 pt-4 pb-2">
          <h3 className="text-[11px] font-semibold tracking-wider uppercase text-slate-500">
            Online — {filtered.length}
          </h3>
        </div>
        <div className="px-2 pb-4 space-y-0.5">
          {loading ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-slate-500">Loading friends...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-slate-500">
                {searchQuery ? 'No members found' : 'No online friends'}
              </p>
            </div>
          ) : (
            filtered.map((member, i) =>
            <motion.button
              key={member.id}
              onClick={() => onSelectMember?.(member.id, member.displayName, member.avatarUrl)}
              initial={{
                opacity: 0,
                x: 10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                duration: 0.2,
                delay: i * 0.03
              }}
              className="w-full flex items-center gap-3 px-4 py-1.5 hover:bg-white/[0.04] rounded-md transition-colors duration-100 text-left">

              <div className="relative flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-maji-light flex items-center justify-center text-sm select-none overflow-hidden">
                  {member.avatarUrl ? (
                    <img src={member.avatarUrl} alt={member.displayName} className="w-full h-full object-cover" />
                  ) : (
                    <span>{getInitials(member.displayName)}</span>
                  )}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-maji-dark" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate text-white">
                  {member.displayName}
                </p>
              </div>
            </motion.button>
            )
          )}
        </div>
      </div>
    </div>
  );

}