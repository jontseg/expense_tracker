import type { Transaction } from "../../types/finance";
import IncomeItem from "./IncomeItem";
import classes from "./IncomeList.module.css";

interface IncomeListProps {
  incomes: Transaction[];
  onDelete: (id: string, type: string) => void;
}
function IncomeList({ incomes, onDelete }: IncomeListProps) {
  const totalIncomes = incomes.reduce((acc, cur) => acc + cur.amount, 0);
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Incomes</h2>
      {incomes.length > 0 && (
        <ul>
          {incomes.map((income) => (
            <IncomeItem key={income.id} income={income} onDelete={onDelete} />
          ))}
          <p className={classes.total}>Total: ${totalIncomes}</p>
        </ul>
      )}
      {incomes.length == 0 && (
        <p className={classes.empty}>No Incomes Yet...</p>
      )}
    </div>
  );
}

export default IncomeList;
