import { HomeIcon, PlusIcon } from 'lucide-react';
import { motion } from 'framer-motion';
interface Server {
  id: string;
  emoji: string;
  name: string;
  color: string;
}
interface ServerSidebarProps {
  servers: Server[];
  selectedServerId: string;
  onSelectServer: (id: string) => void;
}
export function ServerSidebar({
  servers,
  selectedServerId,
  onSelectServer
}: ServerSidebarProps) {
  return (
    <div className="w-[72px] flex-shrink-0 bg-maji-darkest flex flex-col items-center py-3 gap-2 overflow-y-auto">
      {/* Home / MajiChat button */}
      <motion.button
        whileHover={{
          scale: 1.1
        }}
        whileTap={{
          scale: 0.95
        }}
        onClick={() => onSelectServer('home')}
        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 ${selectedServerId === 'home' ? 'bg-pink-500 rounded-xl glow-pink' : 'bg-maji-medium hover:bg-pink-500 hover:rounded-xl'}`}
        aria-label="Home">

        <HomeIcon className="w-5 h-5 text-white" />
      </motion.button>

      {/* Divider */}
      <div className="w-8 h-[2px] bg-white/[0.06] rounded-full my-1" />

      {/* Server icons */}
      {servers.map((server) => {
        const isSelected = selectedServerId === server.id;
        return (
          <div key={server.id} className="relative group flex items-center">
            {/* Selection indicator pill */}
            <motion.div
              className="absolute -left-1 w-1 rounded-r-full bg-white"
              initial={false}
              animate={{
                height: isSelected ? 36 : 0,
                opacity: isSelected ? 1 : 0
              }}
              transition={{
                duration: 0.15
              }} />


            <motion.button
              whileHover={{
                scale: 1.1
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={() => onSelectServer(server.id)}
              className={`w-12 h-12 flex items-center justify-center text-xl transition-all duration-200 select-none ${isSelected ? 'rounded-xl' : 'rounded-2xl hover:rounded-xl'}`}
              style={{
                backgroundColor: isSelected ?
                server.color :
                'rgba(26, 26, 46, 1)'
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  ;(
                  e.currentTarget as HTMLButtonElement).
                  style.backgroundColor = server.color;
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  ;(
                  e.currentTarget as HTMLButtonElement).
                  style.backgroundColor = 'rgba(26, 26, 46, 1)';
                }
              }}
              aria-label={server.name}
              title={server.name}>

              {server.emoji}
            </motion.button>

            {/* Tooltip */}
            <div className="absolute left-full ml-4 px-3 py-1.5 bg-maji-darkest border border-white/10 rounded-md text-sm font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50 shadow-lg">
              {server.name}
              <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-maji-darkest border-l border-b border-white/10 rotate-45" />
            </div>
          </div>);

      })}

      {/* Divider */}
      <div className="w-8 h-[2px] bg-white/[0.06] rounded-full my-1" />

      {/* Add server button */}
      <motion.button
        whileHover={{
          scale: 1.1
        }}
        whileTap={{
          scale: 0.95
        }}
        className="w-12 h-12 rounded-2xl bg-maji-medium hover:bg-emerald-500 hover:rounded-xl flex items-center justify-center transition-all duration-200"
        aria-label="Add a Server">

        <PlusIcon className="w-5 h-5 text-emerald-400 hover:text-white transition-colors" />
      </motion.button>
    </div>);

}