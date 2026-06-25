import styles from "./ProfilePage.module.css";

function ProfilePage() {
    return (
        <section className={styles.page}>
            <div className={styles.card}>
                <h1 className={styles.title}>Profilo</h1>
                <p className={styles.text}>Accesso effettuato con successo. 🎉</p>
            </div>
        </section>
    );
}

export default ProfilePage;
