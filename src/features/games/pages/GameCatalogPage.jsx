import { games } from '../data/games';
import GameCard from '../components/GameCard';
import styles from './GameCatalogPage.module.css';

function GameCatalogPage() {
    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1 className={styles.title}>Catalogo giochi</h1>
                <p className={styles.subtitle}>{games.length} titoli disponibili</p>
            </header>

            <div className={styles.grid}>
                {games.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </div>
        </section>
    );
}

export default GameCatalogPage;
