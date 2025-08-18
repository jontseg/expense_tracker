import classes from './Header.module.css';


interface HeaderProps {
  balance: number;
}

function Header({balance}: HeaderProps) {
  return (
    <header className={classes.header}>
      <h1 className={classes.title}>Balance: ${balance}</h1>
    </header>
  )
}

export default Header