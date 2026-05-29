"use client";
import { useState } from 'react';
import styles from './ImageGallery.module.css';

export default function ImageGallery({ images }) {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className={styles.gallery}>
      <div 
        className={styles.mainImage} 
        style={{ backgroundImage: `url('${mainImage}')` }}
      >
        <div className={styles.badges}>
          <span className={styles.badge}>RERA Approved</span>
          <span className={styles.badge}>Ready to Move</span>
        </div>
      </div>
      
      <div className={styles.thumbnailList}>
        {images.map((img, index) => (
          <div 
            key={index}
            className={`${styles.thumbnail} ${mainImage === img ? styles.active : ''}`}
            style={{ backgroundImage: `url('${img}')` }}
            onClick={() => setMainImage(img)}
          ></div>
        ))}
      </div>
    </div>
  );
}
