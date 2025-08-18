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
    <div className={classes.container}>
      <h2 className={classes.title}>Expenses</h2>
      {expenses.length > 0 && (
        <ul className={classes.list}>
          {expenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete}/>
          ))}
          <p className={classes.total}>Total: ${totalExpenses}</p>
        </ul>
      )}
      {expenses.length == 0 && <p className={classes.empty}>No Expenses Yet...</p>}

    </div>
  );
}

export default ExpenseList;
