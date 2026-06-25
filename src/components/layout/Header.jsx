import { NavLink, useNavigate } from 'react-router';
import logo from '../../assets/logo.svg';
import styles from './Header.module.css';

function Header() {
    const navigate = useNavigate();

    function handleLogout() {
        // qui in futuro: invalidare il token lato .NET
        navigate("/signin");
    }

    const linkClass = ({ isActive }) =>
        isActive ? `${styles.link} ${styles.linkActive}` : styles.link;

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <NavLink to="/games" className={styles.brand}>
                    <img src={logo} alt="" className={styles.logo} aria-hidden="true" />
                    <span className={styles.brandName}>GameStore</span>
                </NavLink>

                <nav className={styles.nav}>
                    <NavLink to="/games" className={linkClass}>Catalogo</NavLink>
                    <NavLink to="/profile" className={linkClass}>Profilo</NavLink>
                </nav>

                <button className={styles.logout} onClick={handleLogout}>Esci</button>
            </div>
        </header>
    );
}

export default Header;
