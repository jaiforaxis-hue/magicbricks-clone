"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <Link href="/" aria-label="AssuredProp home">
            <Image
              src="/logo/AssuredProp_Logo.jpeg"
              alt="AssuredProp Logo"
              width={112}
              height={56}
              className={styles.logoImage}
            />
          </Link>
        </div>
        
        <div className={styles.navLinks}>
          <Link href="/search" className={styles.navLink}>Buy</Link>
          <Link href="/search" className={styles.navLink}>Rent</Link>
          <Link href="/search" className={styles.navLink}>Commercial</Link>
        </div>

        <div className={styles.navActions}>
          <Link href="/post-property" className={`btn-outline ${styles.postBtn}`}>
            Post Property <span className={styles.freeBadge}>FREE</span>
          </Link>
          
          {status === 'loading' ? (
            <span className={styles.loadingText}><span className={styles.loadingDot} /> Checking auth...</span>
          ) : session ? (
            <div className={styles.userMenu}>
              <Link href="/dashboard" className={styles.dashboardLink}>Dashboard</Link>
              <button onClick={() => signOut()} className="btn-secondary">Logout</button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary">Login / Register</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
