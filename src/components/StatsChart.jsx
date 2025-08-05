import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#34d399', '#f87171', '#60a5fa', '#fbbf24', '#a78bfa'];

const StatsChart = ({ expenses }) => {
  const moodSummary = expenses.reduce((acc, curr) => {
    acc[curr.mood] = (acc[curr.mood] || 0) + curr.amount;
    return acc;
  }, {});

  const data = Object.entries(moodSummary).map(([mood, amt]) => ({
    name: mood,
    value: amt,
  }));

  return (
    <div className='bg-white rounded-2xl p-6 shadow-lg max-w-md mx-auto mt-6'>
      <h2 className='text-2xl font-semibold text-gray-800 mb-4'>Spending by Mood</h2>

      {data.length === 0 ? (
        <p className='text-gray-500 text-center'>No data to display.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              dataKey='value'
              data={data}
              outerRadius={100}
              innerRadius={50}
              paddingAngle={5}
              label={({ name }) => name}
              labelLine={false}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: '8px', fontSize: '14px' }}
              formatter={(value) => [`₹${value}`, 'Total']}
            />
            <Legend verticalAlign='bottom' height={36} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default StatsChart;
