"use client";
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Navbar from '@/components/Navbar';
import ImageGallery from '@/components/ImageGallery';
import EmiCalculator from '@/components/EmiCalculator';
import styles from './page.module.css';

export default function PropertyDetails({ params }) {
  const { data: session } = useSession();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: 'I am interested in this property.' });
  const [contactStatus, setContactStatus] = useState('');

  // We are using useEffect to fetch data on the client side now so we can use NextAuth hooks properly without making a separate Client Component wrapper
  useEffect(() => {
    async function fetchProperty() {
      try {
        const { id } = await params;
        const res = await fetch(`/api/properties/${id}`);
        const data = await res.json();
        if (data.success) {
          setProperty(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProperty();
  }, [params]);

  useEffect(() => {
    if (session) {
      setContactForm(prev => ({
        ...prev,
        name: session.user.name || '',
        email: session.user.email || ''
      }));
    }
  }, [session]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus('Sending...');
    
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId: property._id,
          ownerId: property.user?._id || property.user,
          buyerName: contactForm.name,
          buyerEmail: contactForm.email,
          buyerPhone: contactForm.phone,
          message: contactForm.message
        })
      });
      const data = await res.json();
      if (data.success) {
        setContactStatus('Lead Sent Successfully!');
        setTimeout(() => {
          setShowModal(false);
          setContactStatus('');
        }, 2000);
      } else {
        setContactStatus('Failed to send lead.');
      }
    } catch (err) {
      setContactStatus('An error occurred.');
    }
  };

  if (loading) return <main className={styles.detailsPage}><Navbar /><div className="container" style={{paddingTop: '3rem'}}><h2>Loading Property...</h2></div></main>;
  if (!property) return <main className={styles.detailsPage}><Navbar /><div className="container" style={{paddingTop: '3rem'}}><h2>Property Not Found</h2></div></main>;

  const images = property.images?.length > 0 ? property.images : [
    property.image || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1032&q=80',
  ];

  // Parse price for EMI (extract numbers)
  const priceString = property.price || '0';
  let numericalPrice = 15000000; // default 1.5 Cr
  if (priceString.toLowerCase().includes('cr')) {
    numericalPrice = parseFloat(priceString) * 10000000;
  } else if (priceString.toLowerCase().includes('lac')) {
    numericalPrice = parseFloat(priceString) * 100000;
  } else if (!isNaN(parseFloat(priceString))) {
    numericalPrice = parseFloat(priceString);
  }

  return (
    <main className={styles.detailsPage}>
      <Navbar />
      
      <div className={`container ${styles.layout}`}>
        <div className={styles.mainContent}>
          <div className={styles.header}>
            <div className={styles.titleSection}>
              <h1 className={styles.title}>{property.title}</h1>
              <p className={styles.location}>📍 {property.location}, {property.city}</p>
            </div>
            <div className={styles.priceSection}>
              <h2 className={styles.price}>{property.price}</h2>
            </div>
          </div>

          <ImageGallery images={images} />

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Overview</h3>
            <div className={styles.overviewGrid}>
              <div className={styles.overviewItem}>
                <span className={styles.icon}>🛏️</span>
                <div>
                  <div className={styles.label}>Bedrooms</div>
                  <div className={styles.value}>{property.beds || 0} BHK</div>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <span className={styles.icon}>🛁</span>
                <div>
                  <div className={styles.label}>Bathrooms</div>
                  <div className={styles.value}>{property.baths || 0}</div>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <span className={styles.icon}>📐</span>
                <div>
                  <div className={styles.label}>Super Area</div>
                  <div className={styles.value}>{property.area || 'N/A'}</div>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <span className={styles.icon}>🏢</span>
                <div>
                  <div className={styles.label}>Property Type</div>
                  <div className={styles.value}>{property.propertyType}</div>
                </div>
              </div>
            </div>
            <div className={styles.description}>
              <p>
                {property.description || 'No description provided for this property.'}
              </p>
            </div>
          </section>
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.contactCard}>
            <div className={styles.agentInfo}>
              <div className={styles.agentAvatar}>{property.user?.name?.charAt(0) || property.agent?.charAt(0) || 'U'}</div>
              <div>
                <h4 className={styles.agentName}>{property.user?.name || property.agent || 'Unknown Owner'}</h4>
                <p className={styles.agentType}>{property.user?.role || 'Owner'}</p>
              </div>
            </div>
            <button className={`btn-primary ${styles.fullBtn}`} onClick={() => setShowModal(true)}>Contact Owner</button>
          </div>

          <EmiCalculator price={numericalPrice} />
        </aside>
      </div>

      {/* Contact Modal */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3>Contact Owner</h3>
            <button className={styles.closeBtn} onClick={() => setShowModal(false)}>✕</button>
            <p style={{marginBottom: '1rem', color: 'var(--text-muted)'}}>Please provide your details so the owner can contact you.</p>
            
            {contactStatus && <div className={styles.statusMsg}>{contactStatus}</div>}
            
            <form onSubmit={handleContactSubmit} className={styles.contactForm}>
              <input type="text" placeholder="Your Name" required value={contactForm.name} onChange={e => setContactForm({...contactForm, name: e.target.value})} />
              <input type="email" placeholder="Your Email" required value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} />
              <input type="tel" placeholder="Phone Number" required value={contactForm.phone} onChange={e => setContactForm({...contactForm, phone: e.target.value})} />
              <textarea placeholder="Message" rows="3" value={contactForm.message} onChange={e => setContactForm({...contactForm, message: e.target.value})}></textarea>
              <button type="submit" className="btn-primary" disabled={contactStatus === 'Sending...'}>Send Lead</button>
            </form>
          </div>
        </div>
      )}

    </main>
  );
}
