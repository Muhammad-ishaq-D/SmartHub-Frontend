import React, { useState, useEffect } from 'react';
const TimeTracker = () => {
  const [time, setTime] = useState(5048);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  const formatTime = (num) => num.toString().padStart(2, '0');

  return (
    <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-7 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full -ml-16 -mb-16" />
      
      <h3 className="text-lg font-bold mb-4 relative z-10">Time Tracker</h3>
      <div className="text-6xl font-bold mb-6 relative z-10 font-mono">
        {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
      </div>
      <div className="flex gap-3 relative z-10">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="flex-1 bg-white hover:bg-gray-100 text-emerald-700 py-3 rounded-xl flex items-center justify-center gap-2 transition-all font-bold shadow-lg"
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-all font-bold shadow-lg">
          <Square size={20} />
        </button>
      </div>
    </div>
  );
};

const Play = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);
const Pause = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
  </svg>
);
const Square = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="6" width="12" height="12" />
  </svg>
);
export default TimeTracker;