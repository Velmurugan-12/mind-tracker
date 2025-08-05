import React, { useState } from 'react';

const MoodFilter = ({ setFilterMood }) => {
  const moods = ['😊', '😞', '😤', '😐', '🥱'];
  const [activeMood, setActiveMood] = useState(null);

  const handleMoodClick = (m) => {
    setActiveMood(m);
    setFilterMood(m);
  };

  const clearFilter = () => {
    setActiveMood(null);
    setFilterMood(null);
  };

  return (
    <div className='bg-white p-4 rounded-xl shadow flex flex-wrap gap-3 items-center justify-center max-w-md mx-auto mt-4'>
      <span className='text-gray-700 font-semibold'>Filter by Mood:</span>

      {moods.map((m) => (
        <button
          key={m}
          onClick={() => handleMoodClick(m)}
          className={`text-2xl p-2 rounded-full transition-all duration-200 ${
            activeMood === m
              ? 'ring-2 ring-blue-500 scale-110'
              : 'hover:ring-1 hover:ring-gray-300'
          }`}
        >
          {m}
        </button>
      ))}

      <button
        onClick={clearFilter}
        className='text-sm text-blue-600 underline hover:text-blue-800 ml-2'
      >
        Clear
      </button>
    </div>
  );
};

export default MoodFilter;
