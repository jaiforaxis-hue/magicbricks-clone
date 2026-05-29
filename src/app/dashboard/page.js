"use client";
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import styles from './page.module.css';
import Link from 'next/link';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [myProperties, setMyProperties] = useState([]);
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    async function fetchData() {
      if (session?.user?.id) {
        try {
          const [propRes, leadsRes] = await Promise.all([
            fetch(`/api/properties?user=${session.user.id}`),
            fetch(`/api/leads`)
          ]);
          
          const propData = await propRes.json();
          const leadsData = await leadsRes.json();

          if (propData.success) setMyProperties(propData.data);
          if (leadsData.success) setRecentLeads(leadsData.data);
          
        } catch (err) {
          console.error("Error fetching data", err);
        } finally {
          setLoading(false);
        }
      }
    }
    fetchData();
  }, [session]);

  if (status === 'loading' || loading) {
    return <main><Navbar /><div style={{padding: '3rem', textAlign: 'center'}}>Loading dashboard...</div></main>;
  }

  const user = session?.user || { name: 'Guest', role: 'Buyer' };

  return (
    <main className={styles.dashboardPage}>
      <Navbar />
      
      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>{user.name.charAt(0)}</div>
            <h3 className={styles.userName}>{user.name}</h3>
            <p className={styles.userRole}>{user.role}</p>
          </div>
          
          <nav className={styles.sideNav}>
            <Link href="/dashboard" className={`${styles.navItem} ${styles.active}`}>My Magicbox</Link>
            <Link href="/dashboard/properties" className={styles.navItem}>My Properties</Link>
            <Link href="/dashboard/saved" className={styles.navItem}>Saved Properties</Link>
            <Link href="/dashboard/profile" className={styles.navItem}>Profile Settings</Link>
          </nav>
        </aside>

        <section className={styles.mainContent}>
          <h1 className={styles.pageTitle}>Welcome back, {user.name}</h1>
          
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Total Properties</div>
              <div className={styles.statValue}>{myProperties.length}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Total Views</div>
              <div className={styles.statValue}>245</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Total Leads</div>
              <div className={styles.statValue}>12</div>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Recent Leads</h2>
              <button className={`btn-outline ${styles.smallBtn}`}>View All</button>
            </div>
            
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Property Interested In</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.length === 0 ? (
                    <tr><td colSpan="5" style={{textAlign: 'center'}}>No leads yet.</td></tr>
                  ) : (
                    recentLeads.map((lead, idx) => (
                      <tr key={idx}>
                        <td>{lead.buyerName}</td>
                        <td>{lead.buyerPhone}<br/><small>{lead.buyerEmail}</small></td>
                        <td>{lead.propertyId?.title || 'Unknown Property'}</td>
                        <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                        <td><button className={`btn-primary ${styles.smallBtn}`}>Call</button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>My Properties</h2>
              <Link href="/post-property" className={`btn-primary ${styles.smallBtn}`}>Post New</Link>
            </div>
            
            <div className={styles.propertyList}>
              {myProperties.length === 0 ? (
                <div style={{padding: '1rem', color: 'var(--text-muted)'}}>You have not posted any properties yet.</div>
              ) : (
                myProperties.map(prop => (
                  <div key={prop._id} className={styles.propItem}>
                    <div>
                      <h4 className={styles.propTitle}>{prop.title}</h4>
                      <span className={`${styles.status} ${styles.activeStatus}`}>
                        Active
                      </span>
                    </div>
                    <div className={styles.propStats}>
                      <span>👁️ {Math.floor(Math.random() * 100)} Views</span>
                      <span>📞 {Math.floor(Math.random() * 10)} Leads</span>
                      <button className="btn-outline">Edit</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </section>
      </div>
    </main>
  );
}
