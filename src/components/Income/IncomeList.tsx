import type { Transaction } from "../../types/finance";
import IncomeItem from "./IncomeItem";
import classes from './IncomeList.module.css';


interface IncomeListProps {
  incomes: Transaction[];
  onDelete: (id: string, type: string) => void;
}
function IncomeList({ incomes, onDelete }: IncomeListProps) {

  const totalIncomes = incomes.reduce((acc, cur) => acc + cur.amount,  0);
  return (
    <>
      {incomes.length > 0 && (
        <ul>
          {incomes.map((income) => (
            <IncomeItem key={income.id} income={income} onDelete={onDelete}/>
          ))}
          <p>Total: ${totalIncomes}</p>
        </ul>
      )}
      {incomes.length == 0 && <p>No Incomes Yet...</p>}

    </>
  );
}

export default IncomeList;
