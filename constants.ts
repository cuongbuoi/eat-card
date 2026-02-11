import { Suit, CardData, CardValue } from './types';

// Helper to generate full deck data
const generateDeck = (): CardData[] => {
  const deck: CardData[] = [];
  const suits = [Suit.Hearts, Suit.Diamonds, Suit.Clubs, Suit.Spades];
  const values: CardValue[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  // Mapping based on the provided image
  // Converted to arrays as requested. Order corresponds to A -> K.
  const foodMap: Record<Suit, string[]> = {
    [Suit.Hearts]: [ // Món Nước
      'Phở', 
      'Bún bò Huế', 
      'Bún riêu', 
      'Hủ tiếu', 
      'Miến gà',
      'Cháo sườn', 
      'Bánh canh', 
      'Bún mọc', 
      'Mì Quảng', 
      'Bún mắm', 
      'Mì Ramen', 
      'Bún thái', 
      'Hủ tíu thái',
      'Bò kho',
    ],
    [Suit.Diamonds]: [ // Cơm
      'Cơm tấm', 'Cơm gà', 'Cơm chiên', 'Cơm bò lúc lắc',
      'Cơm niêu', 'Cơm cá kho', 'Cơm gà xối mỡ', 'Cơm trộn', 'Cơm chay',
      'Cơm cà ri', 'Cơm vịt', 'Cơm thịt kho'
    ],
    [Suit.Clubs]: [ // Các Loại Bánh
      'Bánh mì', 'Bánh xèo', 'Bánh cuốn', 'Bánh khọt', 'Bánh căn',
      'Bánh ướt', 'Bánh bèo', 'Bánh đúc', 'Bánh hỏi', 'Bánh tráng nướng',
      'Bánh tráng trộn', 'Bánh bột lọc', 'Bánh bao'
    ],
    [Suit.Spades]: [ // Lẩu & Nướng & Khác
      'Bún đậu mắm tôm', 'Bún chả', 'Nem nướng', 'Gỏi cuốn', 'Chả giò',
      'Ốc các loại', 'Lẩu Thái', 'Lẩu bò', 'Lẩu hải sản', 'BBQ nướng',
      'Gà nướng', 'Vịt quay', 'Hải sản', 'Sushi'
    ]
  };

  suits.forEach(suit => {
    values.forEach((value, index) => {
      deck.push({
        suit,
        value,
        dish: foodMap[suit][index],
        color: (suit === Suit.Hearts || suit === Suit.Diamonds) ? 'red' : 'black'
      });
    });
  });

  return deck;
};

export const FULL_DECK = generateDeck();

export const SUIT_ICONS: Record<Suit, string> = {
  [Suit.Hearts]: '♥',
  [Suit.Diamonds]: '♦',
  [Suit.Clubs]: '♣',
  [Suit.Spades]: '♠'
};

export const CATEGORIES = [
  { id: 'ALL', label: 'Tất Cả', icon: '✨' },
  { id: Suit.Hearts, label: 'Món Nước', icon: '🍜' },
  { id: Suit.Diamonds, label: 'Cơm', icon: '🍚' },
  { id: Suit.Clubs, label: 'Các Loại Bánh', icon: '🥖' },
  { id: Suit.Spades, label: 'Lẩu & Nướng', icon: '🔥' },
];