import React, { useState } from "react";
import AddExpenseForm from "../components/AddExpenseForm";
import ExpenseList from "../components/ExpenseList";
import MoodFilter from "../components/MoodFilter";
import StatsChart from "../components/StatsChart";

const Dashboard = ({ expenses, onAddExpense, filterByMood }) => {
  const [filteredMood, setFilteredMood] = useState(null);

  const visibleExpenses = filteredMood ? filterByMood(filteredMood) : expenses;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-extrabold text-blue-700 mb-2">
            🧠 Mindful Spending Tracker
          </h1>
          <p className="text-gray-600 text-sm">
            Track your expenses and emotions with clarity and simplicity
          </p>
        </header> 
        <section>
          <AddExpenseForm onAddExpense={onAddExpense} />
        </section> 
        <section>
          <MoodFilter setFilterMood={setFilteredMood} />
        </section> 
        <section>
          <ExpenseList expenses={visibleExpenses} />
        </section> 
        <section>
          <StatsChart expenses={expenses} />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
