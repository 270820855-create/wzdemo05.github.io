
import React, { useState } from 'react';
import { Settings, Bell, Menu } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
  onOpenSettings: () => void;
  onToggleMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings, onToggleMenu }) => {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    <header className="h-24 md:h-32 flex items-center justify-between px-6 md:px-10 flex-shrink-0 z-30 relative bg-white/90 backdrop-blur-sm border-b-2 border-black shadow-sm">
       {/* Left: Mobile Menu & Logo */}
       <div className="flex items-center gap-4 md:gap-8">
          <button 
            onClick={onToggleMenu}
            className="md:hidden p-2 -ml-2 text-black hover:scale-110 transition-transform"
          >
            <Menu size={32} strokeWidth={3} />
          </button>

          {/* Logo Container */}
          <div className="relative group cursor-pointer">
             {/* If user puts 'logo.png' in public folder, it shows. Otherwise shows the CSS Hexagon Placeholder */}
             {!imgError ? (
               <img 
                 src="/logo.png" 
                 alt="Logo" 
                 onError={() => setImgError(true)}
                 className="w-16 h-16 md:w-24 md:h-24 object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300 z-10 relative"
               />
             ) : (
               /* CSS Fallback: Hexagon Magic Portal Style matching the description */
               <div className="w-16 h-16 md:w-24 md:h-24 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-jinx-blue to-purple-500 blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative w-full h-full bg-black flex items-center justify-center text-white" 
                       style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                     <div className="absolute inset-[3px] bg-white flex items-center justify-center"
                          style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                        <div className="absolute inset-[3px] bg-jinx-dark flex items-center justify-center overflow-hidden"
                             style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                             {/* Inner Stars */}
                             <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIj48L3JlY3Q+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNGRkYiPjwvcmVjdD4KPC9zdmc+')] opacity-50 animate-spin-slow"></div>
                             <span className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-jinx-pink to-jinx-blue animate-pulse">
                               UD
                             </span>
                        </div>
                     </div>
                  </div>
                  {/* Floating Rings */}
                  <div className="absolute inset-[-10%] border-2 border-jinx-blue rounded-full opacity-60 animate-[spin_4s_linear_infinite]" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}></div>
                  <div className="absolute inset-[-20%] border border-jinx-pink rounded-full opacity-40 animate-[spin_6s_linear_infinite_reverse]" style={{ borderRadius: '60% 40% 30% 70% / 50% 40% 50% 60%' }}></div>
               </div>
             )}
          </div>

          <div className="flex flex-col select-none">
            <h1 className="text-4xl md:text-6xl font-anime font-black text-black tracking-tighter drop-shadow-md italic transform -skew-x-6">
              {t('app.title')}
            </h1>
            <div className="flex items-center gap-2 -mt-1 md:-mt-2">
                <span className="text-xs md:text-sm font-mono text-gray-400 tracking-[0.3em] uppercase">Project</span>
                <span className="text-sm md:text-xl font-anime text-white bg-black px-2 transform skew-x-[-10deg] shadow-[2px_2px_0_#CCFF00]">
                  {t('app.subtitle')}
                </span>
            </div>
          </div>
       </div>

       {/* Right: Actions */}
       <div className="flex items-center gap-3 md:gap-6">
          <button className="relative p-3 group overflow-hidden border-2 border-black bg-white hover:bg-black transition-colors shadow-[4px_4px_0_#000]">
             <div className="absolute inset-0 bg-jinx-pink translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
             <Bell strokeWidth={3} className="relative z-10 text-black group-hover:text-white w-6 h-6 md:w-7 md:h-7" />
          </button>
          
          <button 
            onClick={onOpenSettings}
            className="flex items-center gap-3 bg-white text-black px-5 py-2 md:px-8 md:py-3 font-anime font-black text-lg md:text-2xl border-2 border-black hover:-translate-y-1 hover:shadow-[6px_6px_0_#00E5FF] transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-4 h-4 bg-black transform translate-x-2 -translate-y-2 rotate-45"></div>
            <Settings strokeWidth={3} className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-180 transition-transform duration-500" />
            <span className="hidden sm:inline z-10">{t('app.setup')}</span>
          </button>
       </div>
    </header>
  );
};

export default Header;
