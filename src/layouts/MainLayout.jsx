import { Outlet } from 'react-router';
import Header from '../components/layout/Header';
import styles from './MainLayout.module.css';

function MainLayout() {
    return (
        <div className={styles.shell}>
            <Header />
            <main className={styles.content}>
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;
