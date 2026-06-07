import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Premium Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          RENTAL<span className={styles.logoDot}>X</span>
        </div>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink}>Ecosystem</a>
          <a href="#" className={styles.navLink}>Pillars</a>
          <a href="#" className={styles.navLink}>AI-Search</a>
          <a href="#" className={styles.navLink}>Telemetry</a>
        </nav>
        <button className={`${styles.btnLaunch} glow-button`}>Launch Console</button>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badge}>Platform Version 2.0 • Polymorphic Upgrade</div>
        <h1 className={`${styles.title} gradient-text`}>
          The Universal Omni-Category Rental Ecosystem
        </h1>
        <p className={styles.subtitle}>
          RentalX maps the act of renting into an asset-agnostic transaction engine. Onboard, catalog, verify, and settle absolutely any rental category on Earth under a singular, high-velocity identity profile.
        </p>
      </section>

      {/* AI Search Interface Mockup */}
      <div className={styles.searchContainer}>
        <div className={styles.searchIcon}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>
        <input 
          type="text" 
          className={styles.searchBar} 
          placeholder='Try: "Find a production camera rig near my office for tomorrow under ₹2000/day with a stabilizer lens"'
          disabled
        />
        <button className={styles.searchBtn}>AI Search</button>
      </div>

      {/* 4 Macroeconomic Pillars Grid */}
      <section className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardIcon}>🏠</div>
          <h3 className={styles.cardTitle}>Real Estate Core</h3>
          <p className={styles.cardDesc}>
            High-value, high-retention structural spaces spanning independent homes, student hostels, co-working facilities, retail storefronts, and logistics warehouses.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>🚗</div>
          <h3 className={styles.cardTitle}>Mobility & Logistics</h3>
          <p className={styles.cardDesc}>
            High-velocity fleet vectors including commuter cars, electric micro-mobility scooters, transport trucks, and luxury travel vehicles mapped via PostGIS.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>💻</div>
          <h3 className={styles.cardTitle}>Enterprise Tech</h3>
          <p className={styles.cardDesc}>
            High-performance B2B computing nodes, developer laptops, audiovisual rigs, mapping drones, and specialized high-precision tools.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>⚙️</div>
          <h3 className={styles.cardTitle}>Lifestyle & Utilities</h3>
          <p className={styles.cardDesc}>
            High-margin rental items including modular home furniture, consumer power tools, event wear, and specialized industrial repair apparatus.
          </p>
        </div>
      </section>

      {/* Simulated Live Telemetry & Control Panel */}
      <section className={styles.dashboard}>
        <div className={styles.dbHeader}>
          <h3 className={styles.dbTitle}>Omni-Ecosystem Live Telemetry</h3>
          <div className={styles.dbPulse}>
            <span className={styles.pulseDot}></span>
            LIVE ECOSYSTEM MONITOR
          </div>
        </div>

        <div className={styles.dbGrid}>
          {/* Main Monitor Metrics & Real-time Logs */}
          <div className={styles.dbMain}>
            <div className={styles.dbStats}>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Active Nodes</div>
                <div className={styles.statVal}>50,000+</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>Escrow Ledger</div>
                <div className={styles.statVal}>₹42.8M</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>KYC Attestation</div>
                <div className={styles.statVal}>98.4%</div>
              </div>
            </div>

            <div className={styles.recentLogs}>
              <h4 style={{fontSize: "0.95rem", fontWeight: 600, color: "#94a3b8"}}>System Real-time Ingestion Logs</h4>
              
              <div className={styles.logRow}>
                <span className={`${styles.logTag} ${styles.tagOk}`}>OK</span>
                <span className={styles.logMsg}>[Auth Service] JWT Session validated for user: usr_9fa12</span>
                <span className={styles.logTime}>Just now</span>
              </div>
              
              <div className={styles.logRow}>
                <span className={`${styles.logTag} ${styles.tagOk}`}>OK</span>
                <span className={styles.logMsg}>[Forensics Engine] Perceptual hash check verified: asset_img_772a</span>
                <span className={styles.logTime}>2 min ago</span>
              </div>

              <div className={styles.logRow}>
                <span className={`${styles.logTag} ${styles.tagWarn}`}>WARN</span>
                <span className={styles.logMsg}>[Escrow Service] Late fee penalty rules triggered for contract_53a2</span>
                <span className={styles.logTime}>5 min ago</span>
              </div>

              <div className={styles.logRow}>
                <span className={`${styles.logTag} ${styles.tagOk}`}>OK</span>
                <span className={styles.logMsg}>[Catalog Engine] Dynamic EAV metadata mapped for Vehicle node</span>
                <span className={styles.logTime}>12 min ago</span>
              </div>
            </div>
          </div>

          {/* Sidebar System Services Health Check */}
          <div className={styles.dbSide}>
            <div className={styles.sideCard}>
              <h4 className={styles.sideTitle}>Infrastructure Services</h4>
              <div className={styles.systemStatus}>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusLabel}>Spring Cloud Gateway</span>
                  <span className={styles.statusVal}>HEALTHY</span>
                </div>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusLabel}>PostgreSQL 16 Core</span>
                  <span className={styles.statusVal}>ONLINE</span>
                </div>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusLabel}>PostGIS (Geospatial)</span>
                  <span className={styles.statusVal}>ACTIVE</span>
                </div>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusLabel}>pgvector (Search Engine)</span>
                  <span className={styles.statusVal}>ONLINE</span>
                </div>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusLabel}>Apache Kafka Bus</span>
                  <span className={styles.statusVal}>HEALTHY</span>
                </div>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusLabel}>FastAPI AI Services</span>
                  <span className={styles.statusVal}>HEALTHY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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
