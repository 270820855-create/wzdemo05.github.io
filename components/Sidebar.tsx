
import React from 'react';
import { CATEGORIES, PET_SKINS, BUILT_IN_GAMES } from '../constants';
import { Category, PetSkinId, GameId } from '../types';
import { Smile, Gamepad2, X, ChevronRight, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  currentPetId: PetSkinId;
  onSelectPet: (id: PetSkinId) => void;
  onOpenGame: (id: GameId) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeCategory, 
  onSelectCategory,
  currentPetId,
  onSelectPet,
  onOpenGame,
  onClose
}) => {
  const { t } = useLanguage();

  // Helper for Japanese subtitles (purely decorative if not in translation file, usually hardcoded for style)
  const getJPTitle = (key: string) => {
    const map: Record<string, string> = {
        'ALL': '総合', 'AI': '人工知能', 'DESIGN': 'デザイン', 
        'FRONTEND': '開発', 'MEDIA': 'メディア', 'TOOLS': 'ツール', 
        'GAME': 'ゲーム', 'arcade': 'アーケード', 'partner': 'パートナー'
    };
    return map[key] || '';
  };

  return (
    <aside className="w-full h-full flex flex-col bg-white border-r-2 border-black relative overflow-y-auto scrollbar-hide">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik00MCA0MEwwIDQwQTAgMCAwIDEgMCA0MEw0MCAwWiIgZmlsbD0iI2Y1ZjVmNSIgZmlsbC1ydWxlPSJldmVub2RkIi8+Cjwvc3ZnPg==')] opacity-50 pointer-events-none"></div>

      {/* Mobile Close Button */}
      <button 
        onClick={onClose}
        className="md:hidden absolute top-4 right-4 z-50 bg-black text-white p-2 hover:rotate-90 transition-transform shadow-[4px_4px_0_#FF0055]"
      >
        <X size={24} />
      </button>

      {/* Header */}
      <div className="pt-10 pb-6 px-6 relative z-10">
        <div className="flex items-baseline gap-2 mb-2">
            <h2 className="font-anime text-5xl font-black italic tracking-tighter text-black" style={{ textShadow: '2px 2px 0px #eee' }}>
              MENU
            </h2>
            <span className="font-sans font-bold text-gray-400 text-sm tracking-widest">メニュー</span>
        </div>
        <div className="w-full h-1 bg-black relative">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-jinx-pink"></div>
            <div className="absolute -bottom-1 right-0 text-[10px] font-mono text-gray-400">SYS.2.0</div>
        </div>
      </div>
      
      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-3 relative z-10">
        {CATEGORIES.map((cat, idx) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`
              group w-full relative h-16 flex items-center px-4 overflow-hidden transition-all duration-300
              border-2 border-black transform skew-x-[-10deg]
              ${activeCategory === cat.id 
                ? 'bg-neon-green shadow-[6px_6px_0px_#000] -translate-y-1 translate-x-1' 
                : 'bg-white hover:bg-white hover:shadow-[4px_4px_0px_#00E5FF] hover:-translate-y-0.5'
              }
            `}
          >
            {/* Hover Background Slide - hidden when active to show green bg */}
            <div className={`
                absolute inset-0 bg-jinx-pink transform transition-transform duration-300 origin-left
                ${activeCategory === cat.id ? 'hidden' : 'scale-x-0 group-hover:scale-x-100'}
            `}></div>

            {/* Content (Un-skew text) */}
            <div className="flex items-center w-full transform skew-x-[10deg] relative z-10">
                <span className={`
                    font-mono text-xs mr-3 opacity-50 font-bold
                    ${activeCategory === cat.id ? 'text-black' : 'text-gray-400 group-hover:text-white'}
                `}>
                    {(idx + 1).toString().padStart(2, '0')}
                </span>

                <span className={`text-2xl mr-3 ${activeCategory === cat.id ? 'animate-bounce' : ''}`}>
                    {cat.icon}
                </span>

                <div className="flex flex-col items-start leading-none">
                    <span className={`
                        font-anime font-black text-2xl tracking-widest uppercase
                        ${activeCategory === cat.id ? 'text-black' : 'text-black group-hover:text-white'}
                    `}>
                        {t(`category.${cat.id}`)}
                    </span>
                    <span className={`
                        text-[10px] font-bold opacity-70
                        ${activeCategory === cat.id ? 'text-black' : 'text-gray-400 group-hover:text-white'}
                    `}>
                        {getJPTitle(cat.id)}
                    </span>
                </div>

                {/* Active Indicator Arrow */}
                {activeCategory === cat.id && (
                    <div className="ml-auto text-black animate-pulse">
                        <ChevronRight size={24} strokeWidth={4} />
                    </div>
                )}
            </div>
          </button>
        ))}
      </nav>

      {/* Arcade Widget */}
      <div className="mt-8 mx-4 relative z-10">
         <div className="flex items-center justify-between mb-2 px-2">
             <div className="flex items-center gap-2">
                 <Gamepad2 size={20} className="text-black"/>
                 <span className="font-anime font-black text-xl">ARCADE</span>
             </div>
             <span className="text-xs font-bold bg-black text-white px-1">アーケード</span>
         </div>
         
         <div className="grid grid-cols-1 gap-2 bg-gray-100 p-2 border-2 border-black shadow-[4px_4px_0_rgba(0,0,0,0.1)]">
            {BUILT_IN_GAMES.map(game => (
              <button
                key={game.id}
                onClick={() => onOpenGame(game.id)}
                className="
                  flex items-center gap-3 p-2 bg-white border border-black transition-all
                  hover:bg-jinx-blue hover:text-white group
                "
              >
                 <span className="text-xl group-hover:scale-125 transition-transform">{game.icon}</span>
                 <div className="flex flex-col items-start leading-none">
                    <span className="font-bold text-sm">{game.name}</span>
                    <span className="text-[9px] opacity-60 font-mono">START</span>
                 </div>
              </button>
            ))}
         </div>
      </div>

      {/* Partner/Pet Widget */}
      <div className="mt-6 mb-6 mx-4 relative z-10">
         <div className="flex items-center justify-between mb-2 px-2">
             <div className="flex items-center gap-2">
                 <Smile size={20} className="text-black"/>
                 <span className="font-anime font-black text-xl">PARTNER</span>
             </div>
             <span className="text-xs font-bold bg-black text-white px-1">パートナー</span>
         </div>
         
         <div className="flex justify-around bg-black p-3 border-2 border-black relative overflow-hidden">
            {/* Tech grid background */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
            
            {PET_SKINS.map((skin) => (
              <button
                key={skin.id}
                onClick={() => onSelectPet(skin.id)}
                className={`
                  w-12 h-12 rounded-lg border-2 transition-all relative z-10
                  ${currentPetId === skin.id 
                    ? 'border-neon-green shadow-[0_0_10px_#CCFF00] scale-110' 
                    : 'border-gray-600 grayscale hover:grayscale-0 hover:border-white hover:scale-105'
                  }
                `}
                style={{ backgroundColor: skin.avatarColor }}
              >
                 {currentPetId === skin.id && (
                     <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-black animate-ping"></div>
                 )}
              </button>
            ))}
         </div>
      </div>
      
      {/* Decorative footer */}
      <div className="pb-4 px-6 text-[10px] font-mono text-gray-300 text-center select-none">
          UNKNOWN DIMENSION // VER 3.5.0
      </div>

    </aside>
  );
};

export default Sidebar;
