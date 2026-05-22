import React from 'react'

const Login = () => {
  return (
    <main className={styles.container}>
        <h1>Login</h1>
        <form className={styles.loginBox}>
            <div className={styles.inputGroup}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" placeholder='Digite seu email' required/>
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="password">Senha:</label>
                <input type="password" id="password" name="password" placeholder='Digite sua senha' required/>
            </div>
                <button type='submit'>Entrar</button>
        </form>
    </main>
  )
}

export default Login
