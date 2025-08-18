import type { Transaction } from "../../types/finance";
import { formatDate } from "../../utils/util";
import classes from "./ExpenseItem.module.css";

interface ExpenseItemProps {
  expense: Transaction;
  onDelete: (id: string, type: string) => void;
}
function ExpenseItem({ expense, onDelete }: ExpenseItemProps) {
  return (
    <div className={classes.item}>
      <p className={classes.description}>{expense.description}</p>
      <p className={classes.amount}>${expense.amount}</p>
      <p className={classes.date}>{formatDate(expense.date)}</p>
      <button
        className={classes.deleteBtn}
        onClick={() => onDelete(expense.id, "expenses")}
      >
        Delete
      </button>
    </div>
  );
}

export default ExpenseItem;
