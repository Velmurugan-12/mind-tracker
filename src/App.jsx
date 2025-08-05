import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import { initialExpenses } from "./utils/helpers";

const App = () => {
  const [expenses, setExpenses] = useState(initialExpenses);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, { id: Date.now(), ...expense }]);
  };

  const filterByMood = (mood) => {
    return expenses.filter((exp) => exp.mood === mood);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 text-gray-800 font-sans">
      <Dashboard
        expenses={expenses}
        onAddExpense={addExpense}
        filterByMood={filterByMood}
      />
    </div>
  );
};

export default App;
