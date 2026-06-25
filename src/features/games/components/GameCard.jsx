import styles from './GameCard.module.css';

function GameCard({ game }) {
    const outOfStock = game.stock === 0;

    return (
        <article className={styles.card}>
            <div className={styles.cover}>
                <img
                    src={game.cover}
                    alt={`Copertina di ${game.title}`}
                    className={styles.coverImg}
                    loading="lazy"
                />
            </div>

            <div className={styles.body}>
                <h2 className={styles.title}>{game.title}</h2>
                <p className={styles.meta}>{game.genre} · {game.platform}</p>

                <div className={styles.footer}>
                    <span className={styles.price}>€ {game.price.toFixed(2)}</span>
                    <span className={outOfStock ? styles.badgeOut : styles.badgeIn}>
                        {outOfStock ? "Esaurito" : `${game.stock} pz`}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default GameCard;
