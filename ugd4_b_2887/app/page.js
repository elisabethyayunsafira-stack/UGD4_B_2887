'use client';
import React, { useState, useEffect, useRef } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaBolt, FaGem, FaLeaf, FaMoon } from 'react-icons/fa';
import { FaSkullCrossbones, FaFaceSmile, FaFaceMeh } from 'react-icons/fa6';

const ALL_ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon,    color: '#eab308' },
  { icon: FaHeart,    color: '#ec4899' },
  { icon: FaStar,     color: '#f97316' },
  { icon: FaBolt,     color: '#3b82f6' },
  { icon: FaGem,      color: '#a855f7' },
  { icon: FaLeaf,     color: '#22c55e' },
  { icon: FaMoon,     color: '#64748b' },
];

const DIFFICULTIES = [
  { label: 'Easy',   pairs: 4, icon: 'smile' },
  { label: 'Medium', pairs: 6, icon: 'meh'   },
  { label: 'Hard',   pairs: 8, icon: 'skull' },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (pairs) => {
  const icons = ALL_ICONS.slice(0, pairs);
  const paired = icons.flatMap((item, index) => [
    { id: index * 2,     icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);
  return shuffleArray(paired);
};

const renderDiffIcon = (icon, isActive) => {
  const color = isActive ? '#1e1b4b' : '#ffffff';
  if (icon === 'smile') return <FaFaceSmile color={color} size={16} />;
  if (icon === 'meh')   return <FaFaceMeh color={color} size={16} />;
  if (icon === 'skull') return <FaSkullCrossbones color={color} size={16} />;
  return null;
};

export default function Home() {
  const [difficulty, setDifficulty] = useState(0);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  const currentDiff = DIFFICULTIES[difficulty];
  const isGameComplete = matchedCards.length / 2 === currentDiff.pairs;

  const startGame = (diffIndex) => {
    clearInterval(timerRef.current);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimer(0);
    setCards(createCards(DIFFICULTIES[diffIndex].pairs));
    timerRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  };

  useEffect(() => {
    startGame(0);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (isGameComplete) {
      clearInterval(timerRef.current);
    }
  }, [isGameComplete]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard  = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      setMoves(prev => prev + 1);
      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const t = setTimeout(() => setFlippedCards([]), 800);
        return () => clearTimeout(t);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const handleDifficulty = (idx) => {
    setDifficulty(idx);
    startGame(idx);
  };

  const resetGame = () => startGame(difficulty);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-4">

      {/* Judul dengan animasi floating */}
      <div className="animate-float mb-6">
        <h1 className="text-4xl font-extrabold flex items-center gap-3">
          <GiCardJoker className="text-yellow-300 text-4xl" />
          <span style={{
            background: 'linear-gradient(90deg, #fcd9a0, #f9a8d4, #e9b8f5)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Memory Card
          </span>
        </h1>
      </div>

      {/* Difficulty selector */}
      <div className="flex gap-3 mb-5">
        {DIFFICULTIES.map((d, idx) => (
          <button
            key={d.label}
            onClick={() => handleDifficulty(idx)}
            className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 border-2 flex items-center gap-2
              ${difficulty === idx
                ? 'bg-yellow-400 text-indigo-900 border-yellow-400 scale-105 shadow-lg shadow-yellow-400/30'
                : 'bg-white/10 text-white/70 border-white/10 hover:border-white/30 hover:text-white hover:scale-105'
              }`}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center' }}>
              {renderDiffIcon(d.icon, difficulty === idx)}
            </span>
            {d.label} ({d.pairs})
          </button>
        ))}
      </div>

      {/* ScoreBoard */}
      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={currentDiff.pairs}
        timer={timer}
        onReset={resetGame}
        isGameComplete={isGameComplete}
      />

      {/* GameBoard */}
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/10">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />
      </div>
    </div>
  );
}