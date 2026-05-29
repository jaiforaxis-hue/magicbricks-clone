"use client";
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import PropertyCard from '@/components/PropertyCard';
import styles from './page.module.css';

export default function SearchResults() {
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Read initial values from URL
  const [city, setCity] = useState(searchParams.get('city') || 'All');
  const [propertyType, setPropertyType] = useState(searchParams.get('type') || 'All Properties');
  const [beds, setBeds] = useState(searchParams.get('beds') || 'Any');

  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (city !== 'All') query.append('city', city);
        if (propertyType !== 'All Properties') query.append('type', propertyType);
        if (beds !== 'Any') query.append('beds', beds);

        const res = await fetch(`/api/properties?${query.toString()}`);
        const data = await res.json();
        if (data.success) {
          setProperties(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch properties", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, [city, propertyType, beds]);

  return (
    <main className={styles.searchPage}>
      <Navbar />
      
      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <div className={styles.filterBox}>
            <h3 className={styles.filterTitle}>Filters</h3>
            
            <div className={styles.filterGroup}>
              <label>Location</label>
              <input type="text" placeholder="Enter Locality" defaultValue="Bangalore" className={styles.input} />
            </div>

            <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>City</h3>
            <select className={styles.select} value={city} onChange={(e) => setCity(e.target.value)}>
              <option>All</option>
              <option>Bangalore</option>
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Pune</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Property Type</h3>
            <select className={styles.select} value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
              <option>All Properties</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Plot</option>
              <option>Farm Plots</option>
              <option>Commercial</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Bedrooms</h3>
            <div className={styles.buttonGroup}>
              {['Any', '1', '2', '3', '4+'].map(num => (
                <button 
                  key={num} 
                  className={beds === num ? styles.activeBtn : styles.outlineBtn}
                  onClick={() => setBeds(num)}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

            <button className={`btn-primary ${styles.applyBtn}`}>Apply Filters</button>
          </div>
        </aside>

        <section className={styles.resultsArea}>
          <div className={styles.resultsHeader}>
            <h1 className={styles.resultsCount}>{properties.length} Properties Found</h1>
            <div className={styles.sortBox}>
              <label>Sort By: </label>
              <select className={styles.select}>
                <option>Relevance</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{textAlign: 'center', padding: '2rem'}}>Loading properties...</div>
          ) : properties.length === 0 ? (
            <div style={{textAlign: 'center', padding: '2rem'}}>No properties found.</div>
          ) : (
            <div className={styles.propertyGrid}>
              {properties.map(prop => (
                <PropertyCard key={prop._id || prop.id} property={{...prop, id: prop._id || prop.id}} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
