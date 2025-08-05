import React, { useState } from 'react';

const AddExpenseForm = ({ onAddExpense }) => {
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [mood, setMood] = useState('😊');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !desc) return;

    onAddExpense({
      amount: parseFloat(amount),
      desc,
      mood,
      date: new Date().toLocaleDateString(),
    });

    setAmount('');
    setDesc('');
  };

  const moods = ['😊', '😞', '😤', '😐', '🥱'];

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-white p-6 rounded-2xl shadow-lg max-w-md mx-auto'
    >
      <h2 className='text-xl font-semibold mb-4 text-gray-800'>Add New Expense</h2>

      <div className='flex flex-col gap-3'>
        <input
          type='number'
          placeholder='Amount (₹)'
          className='border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type='text'
          placeholder='Description'
          className='border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <div className='flex gap-3 mt-1'>
          {moods.map((m) => (
            <button
              type='button'
              key={m}
              className={`text-2xl p-2 rounded-full transition-all ${
                m === mood ? 'ring-2 ring-blue-400 scale-110' : 'hover:ring-1 hover:ring-gray-300'
              }`}
              onClick={() => setMood(m)}
            >
              {m}
            </button>
          ))}
        </div>

        <button
          type='submit'
          className='bg-blue-600 text-white py-2 px-4 rounded-lg mt-2 hover:bg-blue-700 transition-colors'
        >
          Add Expense
        </button>
      </div>
    </form>
  );
};

export default AddExpenseForm;
