import Image from 'next/image';
import { Asset } from '../../types';
import styles from './AssetCard.module.css';

interface AssetCardProps {
  asset: Asset;
}

export function AssetCard({ asset }: AssetCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {/* Using a standard img tag for external URLs without Next.js domains config overhead */}
        <img 
          src={asset.imageUrls[0]} 
          alt={asset.title} 
          className={styles.image}
        />
        <div className={styles.categoryBadge}>{asset.primaryCategory}</div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{asset.title}</h3>
          <div className={styles.rating}>
            ★ {asset.rating} <span style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>({asset.reviews})</span>
          </div>
        </div>
        
        <div className={styles.location}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          {asset.location}
        </div>
        
        <div className={styles.footer}>
          <div className={styles.price}>
            ₹{asset.costPerUnit.toLocaleString('en-IN')}
            <span className={styles.unit}> / {asset.unitType}</span>
          </div>
          <button className={styles.btnRent}>Rent Now</button>
        </div>
      </div>
    </div>
  );
}
