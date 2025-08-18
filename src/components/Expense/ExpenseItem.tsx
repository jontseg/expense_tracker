import type { Transaction } from "../../types/finance"
import { formatDate } from "../../utils/util"
import classes from './ExpenseItem.module.css';

interface ExpenseItemProps {
  expense: Transaction;
  onDelete: (id: string, type: string) => void;
}
function ExpenseItem({expense, onDelete}: ExpenseItemProps) {
  return (
    <div>
      <p>{expense.description}</p>
      <p>${expense.amount}</p>
      <p>{formatDate(expense.date)}</p>
      <button onClick={() => onDelete(expense.id, "expenses")}>Delete</button>
    </div>
  )
}

export default ExpenseItem