'use client'
import styles from './Manshent.module.css'

export default function Mashnet() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.man}>Mashnet</h2>
        <button className={styles.menuBtn}>...</button>
      </header>

      <div className={styles.accountBox}>
        <div>
          <p className={styles.email}>
            <img src="./shield.png" alt="dvc" className={styles.shieldIcon} />
            brittnilonda5487@gmail.com
          </p>
          <span className={styles.subText}>Tra ID: 100.98.90.148</span>
        </div>
        <button className={styles.openBtn}>Open</button>
      </div>

      <h3 className={styles.sectionTitle}>What would you like to do?</h3>
      <div className={styles.device}>
        <div className={styles.deviceSec}>
          <img src="./device.png" alt="dvc" className={styles.deviceIcon} />
          <button className={styles.menuDevice}>...</button>
        </div>
        <h4>Manage Devices</h4>
        <p>Link devices and manage their permission</p>
        <div className={styles.deviceSec}>
          <button className={styles.exploreBtn}>Explore Now</button>
          <button className={styles.flash}>↗</button>
        </div>
      </div>
      <div className={styles.traffic}>
        <div className={styles.deviceSec}>
          <img src="./traffic.png" alt="dvc" className={styles.trafficIcon} />
          <button className={styles.menuDevice}>...</button>
        </div>
        <h4>Route Traffic</h4>
        <p>Route Traffic ensures fast and secure network</p>
        <div className={styles.deviceSec}>
          <button className={styles.exploreBtn}>Explore Now</button>
          <button className={styles.flash}>↗</button>
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.device}>
          <div className={styles.deviceSec}>
            <img src="./file.png" alt="dvc" className={styles.deviceIcon} />
            <button className={styles.menuDevice}>...</button>
          </div>
          <h4>Shae files</h4>
          <p>Link devices and manage their permission</p>
          <div className={styles.deviceSec}>
            <button className={styles.exploreBtn}>Explore Now</button>
            <button className={styles.flash}>↗</button>
          </div>
        </div>
      </div>
    </div>
  )
}
