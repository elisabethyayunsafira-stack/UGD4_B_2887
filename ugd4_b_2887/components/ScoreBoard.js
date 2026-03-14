import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

function ScoreBoard({ moves, matchedCount, totalPairs, timer, onReset, isGameComplete }) {
  return (
    <div className="text-center mb-5">
      <div className="flex justify-center gap-3 mb-4">
        {/* Timer */}
        <div className="bg-white/10 backdrop-blur-sm px-5 py-2 rounded-xl border border-white/10">
          <p className="text-xs text-indigo-300 flex items-center justify-center gap-1 uppercase tracking-wider">
            <FaClock className="text-indigo-300" /> Waktu
          </p>
          <p className="text-2xl font-bold text-white">{formatTime(timer)}</p>
        </div>
        {/* Moves */}
        <div className="bg-white/10 backdrop-blur-sm px-5 py-2 rounded-xl border border-white/10">
          <p className="text-xs text-indigo-300 flex items-center justify-center gap-1 uppercase tracking-wider">
            <FaMousePointer className="text-indigo-300" /> Percobaan
          </p>
          <p className="text-2xl font-bold text-white">{moves}</p>
        </div>
        {/* Matched */}
        <div className="bg-white/10 backdrop-blur-sm px-5 py-2 rounded-xl border border-white/10">
          <p className="text-xs text-indigo-300 flex items-center justify-center gap-1 uppercase tracking-wider">
            <FaCheck className="text-indigo-300" /> Ditemukan
          </p>
          <p className="text-2xl font-bold text-white">{matchedCount}/{totalPairs}</p>
        </div>
      </div>

      {isGameComplete && (
        <p className="text-yellow-300 font-bold text-base mb-3 animate-pulse bg-yellow-400/10 border border-yellow-400/30 rounded-xl px-4 py-2">
          🎉 Selamat! Selesai dalam waktu {formatTime(timer)} dengan {moves} percobaan!
        </p>
      )}

      <button
        onClick={onReset}
        className="px-6 py-2 bg-yellow-400 text-indigo-900 font-bold rounded-full hover:bg-yellow-300 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-yellow-400/30 flex items-center gap-2 mx-auto"
      >
        {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
        {isGameComplete ? 'Main Lagi' : 'Acak Ulang'}
      </button>
    </div>
  );
}

export default ScoreBoard;