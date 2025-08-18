import type { Transaction } from "../types/finance";
import { useState } from "react";
import classes from "./InputForm.module.css";

interface InputFormProps {
  onAdd: (expense: Transaction, type: string) => void;
}

function InputForm({ onAdd }: InputFormProps) {
  const [type, setType] = useState<"Income" | "Expense">("Expense");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!description.trim() || !amount.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString() + Math.random() * 100,
      description: description.trim(),
      amount: numAmount,
      date: new Date().toISOString(),
    };
    const typeID = type === "Income" ? "incomes" : "expenses";
    onAdd(newTransaction, typeID);
    setDescription("");
    setAmount("");
  };
  return (
    <>
      <form onSubmit={handleSubmit} className={classes.form}>
        <div className={classes.formRow}>
          <div className={classes.field}>
            <label htmlFor="type" className={classes.label}>
              Type:
            </label>
            <select
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value as "Income" | "Expense")}
              className={classes.select}
            >
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          <div className={classes.field}>
            <label htmlFor="description" className={classes.label}>
              Description:
            </label>
            <input
              type="text"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={classes.input}
            />
          </div>

          <div className={classes.field}>
            <label htmlFor="amount" className={classes.label}>
              Amount:
            </label>
            <input
              type="text"
              name="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={classes.input}
            />
          </div>

          <button>Add</button>
        </div>
      </form>
    </>
  );
}

export default InputForm;
