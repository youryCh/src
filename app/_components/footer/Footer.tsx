import styles from './footer.module.scss';

export default function Footer() {
  return (
    <div className={styles.container}>
      <span className={styles.title}>
        © 2026 СРЦ. Все права защищены
      </span>
    </div>
  );
}
