import { useState } from 'react';
import {
  HashIcon,
  Volume2Icon,
  ChevronDownIcon,
  SettingsIcon,
  MicIcon,
  HeadphonesIcon,
  LogOutIcon } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
}
interface ChannelCategory {
  name: string;
  channels: Channel[];
}
interface ChannelListProps {
  serverName: string;
  categories: ChannelCategory[];
  selectedChannelId: string;
  onSelectChannel: (id: string) => void;
  currentUser: {
    avatar: string;
    username: string;
    status: string;
  };
  onLogout: () => void;
}
export function ChannelList({
  serverName,
  categories,
  selectedChannelId,
  onSelectChannel,
  currentUser,
  onLogout
}: ChannelListProps) {
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(
    new Set()
  );
  const [showUserMenu, setShowUserMenu] = useState(false);
  const toggleCategory = (name: string) => {
    setCollapsedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };
  return (
    <div className="w-60 flex-shrink-0 bg-maji-dark flex flex-col h-full">
      {/* Server header */}
      <button className="h-12 px-4 flex items-center justify-between border-b border-white/[0.06] hover:bg-white/[0.04] transition-colors duration-150 flex-shrink-0 group">
        <h2 className="font-heading font-bold text-[15px] text-white truncate">
          {serverName}
        </h2>
        <ChevronDownIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
      </button>

      {/* Channel list */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {categories.map((category) => {
          const isCollapsed = collapsedCategories.has(category.name);
          return (
            <div key={category.name}>
              {/* Category header */}
              <button
                onClick={() => toggleCategory(category.name)}
                className="flex items-center gap-0.5 px-1 mb-1 w-full group">

                <ChevronDownIcon
                  className={`w-3 h-3 text-slate-500 transition-transform duration-150 ${isCollapsed ? '-rotate-90' : ''}`} />

                <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 group-hover:text-slate-300 transition-colors">
                  {category.name}
                </span>
              </button>

              {/* Channels */}
              <AnimatePresence initial={false}>
                {!isCollapsed &&
                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0
                  }}
                  animate={{
                    height: 'auto',
                    opacity: 1
                  }}
                  exit={{
                    height: 0,
                    opacity: 0
                  }}
                  transition={{
                    duration: 0.15
                  }}
                  className="overflow-hidden">

                    {category.channels.map((channel) => {
                    const isSelected = selectedChannelId === channel.id;
                    return (
                      <button
                        key={channel.id}
                        onClick={() => onSelectChannel(channel.id)}
                        className={`w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm transition-colors duration-100 ${isSelected ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'}`}>

                          {channel.type === 'text' ?
                        <HashIcon className="w-4 h-4 flex-shrink-0 text-slate-500" /> :

                        <Volume2Icon className="w-4 h-4 flex-shrink-0 text-slate-500" />
                        }
                          <span className="truncate">{channel.name}</span>
                        </button>);

                  })}
                  </motion.div>
                }
              </AnimatePresence>
            </div>);

        })}
      </div>

      {/* User bar */}
      <div className="relative h-14 px-2 flex items-center gap-3 bg-maji-darkest/60 border-t border-white/[0.04] flex-shrink-0 hover:bg-maji-darkest/80 transition-colors duration-150 group cursor-pointer">
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="flex-1 flex items-center gap-2 min-w-0"
        >
          <div className="relative flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-sm select-none font-semibold overflow-hidden">
              {currentUser.avatar && /^(https?:\/\/|\/images\/)/.test(currentUser.avatar) ? (
                <img src={currentUser.avatar} alt={currentUser.username} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white">{currentUser.avatar}</span>
              )}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-maji-darkest" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate leading-tight">
              {currentUser.username}
            </p>
            <p className="text-[11px] text-emerald-400 truncate leading-tight">
              {currentUser.status}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="p-1.5 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors"
            aria-label="Mute">

            <MicIcon className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors"
            aria-label="Deafen">

            <HeadphonesIcon className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-white/[0.08] text-slate-400 hover:text-slate-200 transition-colors"
            aria-label="Settings">

            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>

        {/* User menu dropdown */}
        {showUserMenu && (
          <div className="absolute bottom-full left-0 right-0 mb-2 bg-maji-darkest border border-white/[0.1] rounded-lg shadow-lg overflow-hidden z-50">
            <button
              onClick={() => {
                setShowUserMenu(false);
                onLogout();
              }}
              className="w-full px-4 py-2 text-sm text-slate-300 hover:bg-red-500/20 hover:text-red-400 transition-colors text-left flex items-center gap-2"
            >
              <LogOutIcon className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>);

}