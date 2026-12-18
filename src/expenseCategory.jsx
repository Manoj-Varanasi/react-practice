import { useState } from "react";

const ExpenseCategory = () => {
  const expenses = [
    { name: "Grocery Run", amount: 1450.5, category: "Food" },
    { name: "Monthly Metro Pass", amount: 800.0, category: "Transport" },
    { name: "Broadband Internet Bill", amount: 999.0, category: "Utilities" },
    { name: "Coffee & Sandwich", amount: 320.0, category: "Food" },
    { name: "Electricity Bill", amount: 2150.0, category: "Utilities" },
    { name: "Cab to Railway Station", amount: 410.0, category: "Transport" },
    { name: "Dinner Takeout", amount: 680.0, category: "Food" },
    { name: "Water Bill", amount: 450.0, category: "Utilities" },
    { name: "Fuel Refill", amount: 1200.0, category: "Transport" },
    { name: "Fruit & Vegetables", amount: 520.0, category: "Food" },
  ];
  const [categoryFilter, setCategoryFilter] = useState("All");
  const getExpenses = (str) => {
    return str == "All"
      ? expenses
      : expenses.filter((each) => each.category === str);
  };
  return (
    <>
      <select onChange={(e) => setCategoryFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Utilities">Utilities</option>
        <option value="Transport">Transport</option>
      </select>
      {getExpenses(categoryFilter).map((each, id) => (
        <h4 key={id}>{each.name}</h4>
      ))}
      <h5>
        {getExpenses(categoryFilter).reduce(
          (val, each) => val + each.amount,
          0,
        )}
      </h5>
    </>
  );
};

export default ExpenseCategory;
