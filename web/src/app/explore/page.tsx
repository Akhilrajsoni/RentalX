import { Navbar } from '../../components/layout/Navbar';
import { AssetCard } from '../../components/ui/AssetCard';
import { mockAssets } from '../../data/mockAssets';
import styles from './explore.module.css';

export default function Explore() {
  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>Explore Assets</h1>
          <div className={styles.filters}>
            <select className={styles.select}>
              <option>All Categories</option>
              <option>Space</option>
              <option>Tech</option>
              <option>Vehicle</option>
              <option>Utility</option>
            </select>
            <select className={styles.select}>
              <option>Sort by: Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
            </select>
          </div>
        </div>

        <div className={styles.grid}>
          {mockAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </main>
    </div>
  );
}
