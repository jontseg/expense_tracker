import type { Transaction } from "../../types/finance"
import { formatDate } from "../../utils/util"
import classes from './IncomeItem.module.css';


interface IncomeItemProps {
  income: Transaction;
  onDelete: (id: string, type: string) => void;
}
function IncomeItem({income, onDelete}: IncomeItemProps) {
  return (
    <div className={classes.item}>
      <p className={classes.description}>{income.description}</p>
      <p className={classes.amount}>${income.amount}</p>
      <p className={classes.date}>{formatDate(income.date)}</p>
      <button className={classes.deleteBtn} onClick={() => onDelete(income.id, "incomes")}>Delete</button>
    </div>
  )
}

export default IncomeItem