import React from 'react';

const ExpenseList = ({ expenses }) => {
  return (
    <div className='bg-white p-6 rounded-2xl shadow-lg max-w-md mx-auto mt-6'>
      <h2 className='text-2xl font-semibold text-gray-800 mb-4'>Your Expenses</h2>

      {expenses.length === 0 ? (
        <p className='text-gray-500 text-center'>No expenses found.</p>
      ) : (
        <ul className='space-y-3'>
          {expenses.map((exp) => (
            <li
              key={exp.id}
              className='flex justify-between items-center bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-all border border-gray-200'
            >
              <div className='flex flex-col text-sm text-gray-700'>
                <span className='font-medium text-base'>{exp.desc} <span className='ml-1'>{exp.mood}</span></span>
                <span className='text-xs text-gray-500'>{exp.date}</span>
              </div>
              <span className='text-blue-600 font-semibold text-base'>₹{exp.amount}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;
