"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './HeroSearch.module.css';

export default function HeroSearch() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Buy');
  const [city, setCity] = useState('Bangalore');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [budget, setBudget] = useState('Budget');

  return (
    <div className={styles.heroSection}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <h1 className={styles.title}>Find Your Dream Property</h1>
        <p className={styles.subtitle}>Explore apartments, villas, plots, and farm plots across top cities</p>
        
        <div className={styles.searchBox}>
          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'Buy' ? styles.active : ''}`}
              onClick={() => setActiveTab('Buy')}
            >
              Buy
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'Rent' ? styles.active : ''}`}
              onClick={() => setActiveTab('Rent')}
            >
              Rent
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'Commercial' ? styles.active : ''}`}
              onClick={() => setActiveTab('Commercial')}
            >
              Commercial
            </button>
          </div>
          
          <div className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <span className={styles.icon}>📍</span>
              <input type="text" placeholder="Enter City, Locality or Project" className={styles.input} value={city} onChange={(e) => setCity(e.target.value)} />
            </div>
            <div className={styles.inputGroup}>
              <span className={styles.icon}>🏠</span>
              <select className={styles.select} value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Plot">Plot</option>
                <option value="Farm Plots">Farm Plots</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <span className={styles.icon}>💰</span>
              <select className={styles.select} value={budget} onChange={(e) => setBudget(e.target.value)}>
                <option>Budget</option>
                <option>Up to 50 Lacs</option>
                <option>50 Lacs - 1 Cr</option>
                <option>1 Cr - 2 Cr</option>
                <option>Above 2 Cr</option>
              </select>
            </div>
            <button 
              className={`btn-primary ${styles.searchBtn}`}
              onClick={() => {
                router.push(`/search?city=${city}&type=${propertyType}&budget=${budget}&tab=${activeTab}`);
              }}
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
