import { Navbar } from '../../components/layout/Navbar';
import styles from './dashboard.module.css';
import { mockUsers } from '../../data/mockAssets';

export default function Dashboard() {
  const user = mockUsers['u1']; // Simulate logged-in user

  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.sidebar}>
          <div className={styles.profileCard}>
            <img src={user.avatar} alt={user.name} className={styles.avatar} />
            <h2 className={styles.userName}>{user.name}</h2>
            <div className={styles.trustScore}>
              Trust Score: <span className={styles.scoreHighlight}>{user.trustRank}</span>
            </div>
            {user.verified && <div className={styles.badgeVerified}>✓ KYC Verified</div>}
          </div>

          <nav className={styles.sideNav}>
            <a href="#" className={`${styles.navItem} ${styles.active}`}>Overview</a>
            <a href="#" className={styles.navItem}>My Rentals</a>
            <a href="#" className={styles.navItem}>My Listings</a>
            <a href="#" className={styles.navItem}>Messages</a>
            <a href="#" className={styles.navItem}>Wallet & Payments</a>
            <a href="#" className={styles.navItem}>Settings</a>
          </nav>
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>Dashboard Overview</h1>
          
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Active Rentals</div>
              <div className={styles.statValue}>2</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Active Listings</div>
              <div className={styles.statValue}>1</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Wallet Balance</div>
              <div className={styles.statValue}>₹4,500</div>
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <div className={styles.activityList}>
              <div className={styles.activityItem}>
                <div className={styles.activityIcon}>💸</div>
                <div className={styles.activityDetails}>
                  <p className={styles.activityText}>Payment released for <strong>Heavy Duty Makita Jackhammer</strong></p>
                  <span className={styles.activityTime}>2 hours ago</span>
                </div>
              </div>
              <div className={styles.activityItem}>
                <div className={styles.activityIcon}>✅</div>
                <div className={styles.activityDetails}>
                  <p className={styles.activityText}>Escrow contract signed for <strong>Sony A7S III Kit</strong></p>
                  <span className={styles.activityTime}>1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
