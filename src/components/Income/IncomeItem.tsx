import type { Transaction } from "../../types/finance"
import { formatDate } from "../../utils/util"
import classes from './IncomeItem.module.css';


interface IncomeItemProps {
  income: Transaction;
  onDelete: (id: string, type: string) => void;
}
function IncomeItem({income, onDelete}: IncomeItemProps) {
  return (
    <div>
      <p>{income.description}</p>
      <p>${income.amount}</p>
      <p>{formatDate(income.date)}</p>
      <button onClick={() => onDelete(income.id, "incomes")}>Delete</button>
    </div>
  )
}

export default IncomeItem