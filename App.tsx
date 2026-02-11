import React, { useState } from 'react';
import { FULL_DECK, CATEGORIES } from './constants';
import { CardData } from './types';
import PlayingCard from './components/PlayingCard';
import { Utensils } from 'lucide-react';

const App: React.FC = () => {
  const [currentCard, setCurrentCard] = useState<CardData | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const drawCard = () => {
    if (isShuffling) return;

    // Filter deck based on category
    const validDeck = selectedCategory === 'ALL' 
      ? FULL_DECK 
      : FULL_DECK.filter(card => card.suit === selectedCategory);

    if (validDeck.length === 0) return;

    // Reset states
    setIsFlipped(false);
    setIsShuffling(true);

    // Simulate shuffling time
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * validDeck.length);
      const selected = validDeck[randomIndex];
      setCurrentCard(selected);
      setIsShuffling(false);
      
      // Auto flip after shuffle
      setTimeout(() => {
        setIsFlipped(true);
      }, 100);
    }, 800);
  };

  const handleCategoryChange = (catId: string) => {
    if (isShuffling) return;
    setSelectedCategory(catId);
    setCurrentCard(null);
    setIsFlipped(false);
  };

  return (
    <div className="h-[100dvh] w-full bg-stone-900 flex flex-col items-center py-4 overflow-hidden relative touch-none">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(251,146,60,0.1),rgba(0,0,0,0))]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 pointer-events-none"></div>

      {/* Header */}
      <header className="flex-none text-center space-y-1 z-10 px-4 mt-2">
        <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-amber-200 to-yellow-400 drop-shadow-xl tracking-tight">
          Hôm Nay Ăn Gì?
        </h1>
        <p className="text-stone-400 text-sm md:text-lg font-medium">Chọn nhóm món ăn và để bài quyết định!</p>
      </header>

      {/* Categories - Horizontal Scroll for Mobile */}
      <div className="flex-none w-full max-w-4xl z-10 mt-4 px-4">
        <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar snap-x justify-start md:justify-center items-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`
                flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 font-bold text-sm snap-start whitespace-nowrap
                ${selectedCategory === cat.id 
                  ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-500/20' 
                  : 'bg-stone-800/50 border-stone-700 text-stone-400 hover:bg-stone-800 hover:border-stone-500 hover:text-stone-200'}
              `}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Game Area - Flex Grow */}
      <main className="flex-grow flex flex-col items-center justify-center w-full z-10 min-h-0 relative">
        
        {/* Card Stage - Using responsive wrapper */}
        <div className="w-full h-full flex justify-center items-center">
          <div className="relative w-[72vw] max-w-[300px] aspect-[2/3] md:w-[320px] md:h-[480px]">
          
            {/* Deck Stack Visuals */}
            {!currentCard && !isShuffling && (
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer group" onClick={drawCard}>
                  {/* Bottom cards in stack */}
                  <PlayingCard 
                    card={null} 
                    isFlipped={false} 
                    className="w-full h-full absolute top-0 rotate-6 translate-x-[5%] opacity-60 scale-95 transition-transform group-hover:rotate-12 group-hover:translate-x-[10%]"
                  />
                  <PlayingCard 
                    card={null} 
                    isFlipped={false} 
                    className="w-full h-full absolute top-0 -rotate-6 -translate-x-[5%] opacity-80 scale-95 transition-transform group-hover:-rotate-12 group-hover:-translate-x-[10%]"
                  />
                  {/* Top card */}
                  <PlayingCard 
                    card={null} 
                    isFlipped={false} 
                    className="w-full h-full z-10 shadow-2xl transition-transform duration-300 group-hover:-translate-y-2"
                  />
                  
                  {/* CTA Overlay */}
                  <div className="absolute z-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full px-2 text-center">
                      <div className="inline-block bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-2xl">
                          <span className="text-white font-bold text-sm md:text-lg animate-pulse block">
                            {selectedCategory === 'ALL' ? 'Rút Ngẫu Nhiên' : 'Rút Món Này'}
                          </span>
                      </div>
                  </div>
              </div>
            )}

            {/* Active Card Animation */}
            {(currentCard || isShuffling) && (
              <PlayingCard 
                card={currentCard} 
                isFlipped={isFlipped} 
                className={`w-full h-full transition-all duration-700 ease-out transform ${isShuffling ? 'animate-bounce' : 'scale-105'}`}
              />
            )}
          </div>
        </div>

      </main>

      {/* Controls & Footer - Fixed Bottom */}
      <div className="flex-none flex flex-col items-center gap-3 z-10 w-full px-6 mb-4 md:mb-8">
        <button 
          onClick={drawCard}
          disabled={isShuffling}
          className={`
            w-full max-w-sm relative overflow-hidden group py-3 md:py-4 rounded-full font-bold text-lg md:text-xl shadow-2xl flex items-center justify-center gap-3 transition-all transform active:scale-95 border-2
            ${isShuffling 
              ? 'bg-stone-700 border-stone-600 cursor-not-allowed text-stone-500' 
              : 'bg-stone-800 border-orange-500/50 text-orange-400 hover:text-orange-300 hover:bg-stone-800/80 hover:border-orange-400'}
          `}
        >
          {isShuffling ? (
            <span className="flex items-center gap-2">
               <span className="w-2 h-2 bg-stone-500 rounded-full animate-bounce"></span>
               <span className="w-2 h-2 bg-stone-500 rounded-full animate-bounce delay-100"></span>
               <span className="w-2 h-2 bg-stone-500 rounded-full animate-bounce delay-200"></span>
            </span>
          ) : (
            <>
              <Utensils className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-12 transition-transform" />
              {currentCard ? 'Chọn Lại' : 'Rút Bài'}
            </>
          )}
        </button>
      </div>

    </div>
  );
};

export default App;