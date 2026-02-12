import React, { useState } from "react";
import axios from "axios";
import "../styles/main.css";

function ExpenseSplit() {
  const [total, setTotal] = useState("");
  const [members, setMembers] = useState("");

  const createExpense = async () => {
    await axios.post("http://localhost:5000/api/expense/create", {
      total,
      members: members.split(",")
    });
    alert("Expense Created");
  };

  return (
    <div className="card">
      <h2>Create Expense</h2>
      <input
        type="number"
        placeholder="Total Amount"
        onChange={(e) => setTotal(e.target.value)}
      />
      <textarea
        placeholder="Comma separated wallet addresses"
        onChange={(e) => setMembers(e.target.value)}
      />
      <button onClick={createExpense}>Create</button>
    </div>
  );
}

export default ExpenseSplit;
