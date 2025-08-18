import type { Transaction } from "../../types/finance";
import ExpenseItem from "./ExpenseItem";
import classes from './ExpenseList.module.css';

interface ExpenseListProps {
  expenses: Transaction[];
  onDelete: (id: string, type: string) => void;
}
function ExpenseList({ expenses, onDelete }: ExpenseListProps) {

  const totalExpenses = expenses.reduce((acc, cur) => acc + cur.amount,  0);
  return (
    <>
      {expenses.length > 0 && (
        <ul>
          {expenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete}/>
          ))}
          <p>Total: ${totalExpenses}</p>
        </ul>
      )}
      {expenses.length == 0 && <p>No Expenses Yet...</p>}

    </>
  );
}

export default ExpenseList;
