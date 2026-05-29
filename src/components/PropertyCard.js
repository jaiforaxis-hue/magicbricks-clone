"use client";
import { useState } from 'react';
import Link from 'next/link';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
  const [favorite, setFavorite] = useState(false);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorite(!favorite);
  };

  // Using some mock default data if not provided
  const prop = property || {
    id: '1',
    title: 'Luxury 3 BHK Apartment',
    price: '₹ 1.5 Cr',
    location: 'Indiranagar, Bangalore',
    beds: 3,
    baths: 3,
    area: '1800 sqft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    isNew: true,
    agent: 'Magic Homes'
  };

  return (
    <Link href={`/property/${prop.id}`} className={styles.cardLink}>
      <div className={styles.propertyCard}>
        <div className={styles.imageContainer}>
          <div 
            className={styles.cardImage} 
            style={{backgroundImage: `url('${prop.image || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'}')`}}
          />
          {(prop.isNew || prop.isNewProperty) && <span className={styles.badge}>New</span>}
          <button 
            className={`${styles.favoriteBtn} ${favorite ? styles.favorited : ''}`}
            onClick={handleFavorite}
            aria-label="Add to favorites"
          >
            ♥
          </button>
        </div>
        
        <div className={styles.details}>
          <div className={styles.priceRow}>
            <h3 className={styles.price}>{prop.price}</h3>
            <span className={styles.area}>{prop.area}</span>
          </div>
          
          <h4 className={styles.title}>{prop.title}</h4>
          <p className={styles.location}>📍 {prop.location}</p>
          
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.icon}>🛏️</span>
              <span>{prop.beds} Beds</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>🛁</span>
              <span>{prop.baths} Baths</span>
            </div>
          </div>
          
          <div className={styles.footer}>
            <span className={styles.agent}>👤 {prop.agent}</span>
            <button className={styles.contactBtn}>Contact</button>
          </div>
        </div>
      </div>
    </Link>
  );
}
