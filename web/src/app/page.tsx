import { Navbar } from '../components/layout/Navbar';
import { SearchBar } from '../components/features/SearchBar';
import { AssetCard } from '../components/ui/AssetCard';
import { mockAssets } from '../data/mockAssets';
import styles from './page.module.css';

export default function Home() {
  const featuredAssets = mockAssets.filter(asset => asset.featured);

  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.badge}>Live Marketplace</div>
          <h1 className={`${styles.title} gradient-text`}>
            Rent anything, anywhere.
          </h1>
          <p className={styles.subtitle}>
            From high-end production cameras to downtown lofts. 
            Discover the universal ecosystem for all your rental needs.
          </p>
          
          <SearchBar />
        </section>

        {/* Featured Assets Grid */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Trending Near You</h2>
            <button className={styles.btnOutline}>View All</button>
          </div>
          
          <div className={styles.grid}>
            {featuredAssets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>

        {/* Macroeconomic Pillars Grid (from previous design) */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Explore by Category</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🏠</div>
              <h3 className={styles.cardTitle}>Real Estate Core</h3>
              <p className={styles.cardDesc}>
                High-value spaces spanning independent homes, hostels, and offices.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon}>🚗</div>
              <h3 className={styles.cardTitle}>Mobility & Logistics</h3>
              <p className={styles.cardDesc}>
                Commuter cars, electric scooters, and luxury travel vehicles.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon}>💻</div>
              <h3 className={styles.cardTitle}>Enterprise Tech</h3>
              <p className={styles.cardDesc}>
                B2B computing nodes, developer laptops, and audiovisual rigs.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon}>⚙️</div>
              <h3 className={styles.cardTitle}>Lifestyle & Utilities</h3>
              <p className={styles.cardDesc}>
                Home furniture, consumer power tools, and event wear.
              </p>
            </div>
          </div>
        </section>

      </main>

      <footer className={styles.footer}>
        <div>© 2026 RentalX Inc. All rights reserved.</div>
        <div className={styles.footerLinks}>
          <a href="#">Security (DPDP)</a>
          <a href="#">System API docs</a>
          <a href="#">Architecture Map</a>
        </div>
      </footer>
    </div>
  );
}
