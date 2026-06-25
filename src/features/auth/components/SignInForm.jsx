
import { Link, useNavigate } from 'react-router';
import logo from '../../../assets/logo.svg'
import formStyles from './SignInForm.module.css'
import { useState } from 'react';

function SignInForm() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin (e) {
        e.preventDefault();
        // qui in futuro: chiamata alle API .NET per autenticare
        navigate("/games");
    }

    return (
        <form className={formStyles.signInForm} onSubmit={handleLogin}>
            <img src={logo} alt="GameStore" className={formStyles.logo} />
            <h1 className={formStyles.title}>Accedi</h1>

            <div className={formStyles.field}>
                <label htmlFor="username">Nome utente</label>
                <input onChange={(e) => setUsername(e.target.value)} id="username" type="text" placeholder="es. mario.rossi" value={username}/>
            </div>

            <div className={formStyles.field}>
                <label htmlFor="password">Password</label>
                <input onChange={(e) => setPassword(e.target.value)} id="password" type="password" placeholder="es. Mar3t34!@" value={password} />
            </div>

            <button type="submit" className={formStyles.submit}>Accedi</button>
            <p className={formStyles.footer}>Non hai un account? <Link className={formStyles.footerLink} to='/signup'>Registrati</Link></p>
        </form>
    );

}

export default SignInForm
