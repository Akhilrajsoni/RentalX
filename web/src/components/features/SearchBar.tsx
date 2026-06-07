import styles from './SearchBar.module.css';

export function SearchBar() {
  return (
    <div className={styles.searchWrapper}>
      <div className={styles.inputGroup}>
        <label className={styles.label}>Looking For</label>
        <input 
          type="text" 
          className={styles.input} 
          placeholder='e.g., "Camera rig under ₹2000/day"' 
        />
      </div>
      
      <div className={styles.inputGroup}>
        <label className={styles.label}>Location</label>
        <input 
          type="text" 
          className={styles.input} 
          placeholder='Bengaluru, India' 
        />
      </div>
      
      <div className={styles.inputGroup}>
        <label className={styles.label}>Dates</label>
        <input 
          type="text" 
          className={styles.input} 
          placeholder='Add dates' 
        />
      </div>

      <button className={styles.searchBtn} aria-label="Search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>
    </div>
  );
}
