
import { Link } from 'react-router';
import logo from '../../../assets/logo.svg'
import formStyles from './SignUpForm.module.css'

function SignUpForm() {

    return (
        <form className={formStyles.signUpForm}>
            <img src={logo} alt="GameStore" className={formStyles.logo} />
            <h1 className={formStyles.title}>Crea un account</h1>

            <div className={formStyles.field}>
                <label htmlFor="email">Indirizzo email</label>
                <input id="email" type="email" placeholder="es. mario.rossi@example.com" />
            </div>

            <div className={formStyles.field}>
                <label htmlFor="username">Nome utente</label>
                <input id="username" type="text" placeholder="es. mario.rossi" />
            </div>

            <div className={formStyles.field}>
                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="es. Mar3t34!@" />
            </div>

            <button type="submit" className={formStyles.submit}>Registrati</button>
            <p className={formStyles.footer}>Hai già un account? <Link className={formStyles.footerLink} to='/signin'>Accedi</Link></p>
        </form>
    );

}

export default SignUpForm
