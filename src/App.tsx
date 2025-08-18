import { useState } from "react";
import Header from "./components/Header";
import InputForm from "./components/InputForm";
import ExpenseList from "./components/Expense/ExpenseList";
import IncomeList from "./components/Income/IncomeList";
import { storage } from "./utils/localStorage";
import type { Transaction } from "./types/finance";
import "./App.css";

function App() {
  const [balance, setBalance] = useState<number>(() =>
    storage.get("balance", 1000)
  );
  const [expenses, setExpenses] = useState<Transaction[]>(() =>
    storage.get("expenses", [])
  );
  const [incomes, setIncomes] = useState<Transaction[]>(() =>
    storage.get("incomes", [])
  );

  //  id: string;
  // description: string;
  // amount: number;
  // date: string;
  function addTransaction(newTransaction: Transaction, type: string) {
    const curTransactions = storage.get(type, []) as Transaction[];
    const newTransactions = [...curTransactions, newTransaction];
    storage.set(type, newTransactions);
    let newTransactionAmount = newTransaction.amount;
    if (type === "expenses") {
      setExpenses(newTransactions);
      newTransactionAmount = newTransactionAmount * -1;
    }
    if (type === "incomes") {
      setIncomes(newTransactions);
    }

    const curBalance = storage.get("balance", 1000);
    const newBalance = curBalance + newTransactionAmount;
    storage.set("balance", newBalance);
    setBalance(newBalance);
  }

  function deleteTransaction(id: string, type: string) {
    const curTransactions = storage.get(type, []) as Transaction[];
    let deletedTransactionAmount =
      curTransactions.find((transaction) => transaction.id == id)?.amount || 0;
    const newTransactions = curTransactions.filter(
      (transaction) => transaction.id !== id
    );
    storage.set(type, newTransactions);
    if (type === "expenses") {
      setExpenses(newTransactions);
    }
    if (type === "incomes") {
      setIncomes(newTransactions);
      deletedTransactionAmount = -1 * deletedTransactionAmount;
    }

    const curBalance = storage.get("balance", 1000);
    const newBalance = curBalance + deletedTransactionAmount;
    storage.set("balance", newBalance);
    setBalance(newBalance);
  }

  return (
    <div className="app">
      <Header balance={balance} />
      <InputForm onAdd={addTransaction}/>
      <div className="lists-container">
        <ExpenseList expenses={expenses} onDelete={deleteTransaction} />
        <IncomeList incomes={incomes} onDelete={deleteTransaction} />
      </div>
    </div>
  );
}

export default App;
