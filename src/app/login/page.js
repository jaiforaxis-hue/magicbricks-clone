"use client";
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isLogin) {
      const res = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (res?.error) {
        setError(res.error);
      } else {
        router.push(redirect);
      }
    } else {
      // Register
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await res.json();
        if (res.ok) {
          // Auto login after registration
          await signIn('credentials', {
            redirect: false,
            email: formData.email,
            password: formData.password,
          });
          router.push(redirect);
        } else {
          setError(data.message || 'Registration failed');
        }
      } catch (err) {
        setError('An error occurred during registration');
      }
    }
    setLoading(false);
  };

  const handleGoogleLogin = () => {
    signIn('google', { callbackUrl: redirect });
  };

  return (
    <main className={styles.authPage}>
      <div className={styles.authContainer}>
        <div className={styles.logo}>
          <Link href="/">AssuredProp</Link>
        </div>
        
        <div className={styles.card}>
          <h1 className={styles.title}>{isLogin ? 'Welcome Back' : 'Create an Account'}</h1>
          <p className={styles.subtitle}>
            {isLogin ? 'Enter your details to access your account' : 'Join us to list your property quickly'}
          </p>
          {redirect !== '/dashboard' && (
            <div className={styles.notice}>
              You need to sign in or register before posting your property.
            </div>
          )}

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            {!isLogin && (
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required={!isLogin}
                  className={styles.input} 
                />
              </div>
            )}
            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className={styles.input} 
              />
            </div>
            <div className={styles.formGroup}>
              <label>Password</label>
              <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                className={styles.input} 
              />
            </div>

            <button type="submit" disabled={loading} className={`btn-primary ${styles.submitBtn}`}>
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Sign Up')}
            </button>
          </form>

          <div className={styles.divider}>
            <span>OR</span>
          </div>

          <button onClick={handleGoogleLogin} className={`btn-outline ${styles.googleBtn}`}>
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className={styles.googleIcon} />
            Continue with Google
          </button>

          <p className={styles.toggleText}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => setIsLogin(!isLogin)} className={styles.toggleLink}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
