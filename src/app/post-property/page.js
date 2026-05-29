"use client";
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CldUploadWidget } from 'next-cloudinary';
import Navbar from '@/components/Navbar';
import styles from './page.module.css';

export default function PostProperty() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = '/post-property';

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(`/login?redirect=${encodeURIComponent(redirectUrl)}`);
    }
  }, [status, router, redirectUrl]);
  const [formData, setFormData] = useState({
    title: '',
    propertyType: 'Apartment',
    city: '',
    location: '',
    price: '',
    beds: 1,
    baths: 1,
    area: '',
    description: '',
    images: [],
    isNewProperty: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      if (data.success) {
        setMessage('Property posted successfully!');
        setFormData({
          title: '',
          propertyType: 'Apartment',
          city: '',
          location: '',
          price: '',
          beds: 1,
          baths: 1,
          area: '',
          description: '',
          images: [],
          isNewProperty: false,
        });
        // Redirect to dashboard after a short delay
        setTimeout(() => router.push('/dashboard'), 1500);
      } else {
        setMessage(data.error || 'Failed to post property');
      }
    } catch (err) {
      setMessage('Error posting property.');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || status === 'unauthenticated') {
    return (
      <main className={styles.postPage}>
        <Navbar />
        <div className="container" style={{ paddingTop: '3rem', textAlign: 'center' }}>
          <h2>{status === 'loading' ? 'Checking authentication...' : 'Redirecting to login...'}</h2>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.postPage}>
      <Navbar />
      <div className={`container ${styles.formContainer}`}>
        <div className={styles.formCard}>
          <h1 className={styles.title}>Post Your Property</h1>
          <p className={styles.subtitle}>Sell or Rent your property for free</p>
          
          {message && <div className={styles.alert}>{message}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Property Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required className={styles.input} placeholder="e.g. Beautiful 3 BHK in Whitefield" />
            </div>

            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Property Type</label>
                <select name="propertyType" value={formData.propertyType} onChange={handleChange} className={styles.select}>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                  <option value="Farm Plots">Farm Plots</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Price (e.g. ₹ 1.5 Cr)</label>
                <input type="text" name="price" value={formData.price} onChange={handleChange} required className={styles.input} />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} required className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Locality</label>
                <input type="text" name="location" value={formData.location} onChange={handleChange} required className={styles.input} />
              </div>
            </div>

            <div className={styles.formGroup} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input
                type="checkbox"
                id="isNewProperty"
                name="isNewProperty"
                checked={formData.isNewProperty}
                onChange={handleChange}
              />
              <label htmlFor="isNewProperty">Mark as New Launch</label>
            </div>

            {formData.propertyType !== 'Plot' && formData.propertyType !== 'Farm Plots' && (
              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>Bedrooms</label>
                  <input type="number" name="beds" value={formData.beds} onChange={handleChange} min="0" className={styles.input} />
                </div>
                <div className={styles.formGroup}>
                  <label>Bathrooms</label>
                  <input type="number" name="baths" value={formData.baths} onChange={handleChange} min="0" className={styles.input} />
                </div>
              </div>
            )}

            <div className={styles.formGroup}>
              <label>Super Area (sqft)</label>
              <input type="text" name="area" value={formData.area} onChange={handleChange} className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className={styles.textarea} placeholder="Highlight key features of your property..."></textarea>
            </div>

            <div className={styles.formGroup}>
              <label>Images</label>
              <CldUploadWidget 
                uploadPreset="magicbricks_preset" 
                onSuccess={(result) => {
                  setFormData(prev => ({...prev, images: [...prev.images, result.info.secure_url]}));
                }}
              >
                {({ open }) => (
                  <button type="button" onClick={() => open()} className="btn-outline">
                    Upload Images
                  </button>
                )}
              </CldUploadWidget>
              
              {formData.images && formData.images.length > 0 && (
                <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem'}}>
                  {formData.images.map((img, idx) => (
                    <img key={idx} src={img} alt={`Upload ${idx}`} style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px'}} />
                  ))}
                </div>
              )}
            </div>

            <button type="submit" disabled={loading} className={`btn-primary ${styles.submitBtn}`}>
              {loading ? 'Posting...' : 'Post Property Now'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
