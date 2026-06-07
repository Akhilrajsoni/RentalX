import Link from 'next/link';
import styles from './Navbar.module.css';

export function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        RENTAL<span className={styles.logoDot}>X</span>
      </Link>
      
      <div className={styles.navLinks}>
        <Link href="/explore" className={styles.link}>Explore</Link>
        <Link href="/categories" className={styles.link}>Categories</Link>
        <Link href="/dashboard" className={styles.link}>Dashboard</Link>
      </div>

      <div className={styles.actions}>
        <button className={styles.btnLogin}>Log In</button>
        <button className={styles.btnSignup}>Sign Up</button>
      </div>
    </nav>
  );
}
