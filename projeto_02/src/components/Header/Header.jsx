import styles from './Header.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
    <div className={styles.logoArea}>
      <img src=".\src\assets\react.svg" alt="Logo" className={styles.logo}/>
        <h1>VALEU</h1>
    </div>
    <nav>
        <a href="#">Home</a>
        <a href="#">Sobre</a>
        <a href="#">Contato</a>
    </nav>
    </header>
  )
}

export default Header
