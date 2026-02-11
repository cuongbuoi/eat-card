import React from 'react';
import { CardData } from '../types';
import { UtensilsCrossed, ChefHat } from 'lucide-react';

interface PlayingCardProps {
  card: CardData | null;
  isFlipped: boolean;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const PlayingCard: React.FC<PlayingCardProps> = ({ card, isFlipped, onClick, className = '', size = 'md' }) => {
  
  return (
    <div 
      className={`perspective-1000 ${className} cursor-pointer group`} 
      onClick={onClick}
    >
      <div className={`relative w-full h-full duration-700 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : 'hover:-translate-y-2'}`}>
        
        {/* Card Back - Appetizing Design */}
        <div className={`absolute w-full h-full rounded-2xl shadow-xl backface-hidden overflow-hidden bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 flex items-center justify-center border-[3px] border-white/20`}>
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
            
            {/* Decorative Circle */}
            <div className="absolute w-32 h-32 rounded-full border-4 border-white/30 flex items-center justify-center">
               <div className="w-24 h-24 rounded-full border-2 border-white/20"></div>
            </div>

            {/* Central Icon */}
            <div className="relative z-10 text-white flex flex-col items-center gap-2">
                <ChefHat className="w-12 h-12 drop-shadow-md" />
                <span className="text-sm font-bold tracking-widest uppercase opacity-90">Menu</span>
            </div>
        </div>

        {/* Card Front - Recipe/Menu Card Style */}
        {card && (
          <div className={`absolute w-full h-full bg-[#fffcf5] rounded-2xl shadow-xl rotate-y-180 backface-hidden flex flex-col p-4 border border-stone-200 relative overflow-hidden`}>
            
            {/* Decorative Background Accents */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-100 rounded-full blur-3xl opacity-50 -ml-10 -mb-10"></div>

            {/* Inner Frame */}
            <div className="w-full h-full border-[3px] border-double border-stone-300 rounded-xl flex flex-col items-center justify-center relative z-10 p-4">
                
                {/* Top Label */}
                <div className="absolute top-4 text-xs font-bold text-stone-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-stone-300"></span>
                    Món Ngon
                    <span className="w-8 h-[1px] bg-stone-300"></span>
                </div>

                {/* Dish Name */}
                <div className="flex-grow flex items-center justify-center w-full">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-transparent bg-clip-text bg-gradient-to-br from-slate-800 to-slate-600 drop-shadow-sm leading-tight px-1 break-words">
                      {card.dish}
                    </h3>
                </div>

                {/* Bottom Decor */}
                <div className="absolute bottom-4 opacity-30 text-stone-500">
                    <UtensilsCrossed className="w-6 h-6" />
                </div>
            </div>

            {/* Corner Flourishes */}
            <svg className="absolute top-4 left-4 w-6 h-6 text-orange-300 opacity-60" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0h24v24H0z" fill="none"/>
                <path d="M6 6h12v12H6z" opacity=".3"/>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            </svg>
             <svg className="absolute bottom-4 right-4 w-6 h-6 text-orange-300 opacity-60 rotate-180" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0h24v24H0z" fill="none"/>
                <path d="M6 6h12v12H6z" opacity=".3"/>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            </svg>

          </div>
        )}
      </div>
    </div>
  );
};

export default PlayingCard;