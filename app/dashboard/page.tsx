'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useSnackbar } from 'notistack';
import { logout } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/store';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { currentUser } = useAppSelector((state) => state.auth);

  // Protect route: redirect unauthenticated users to "/"
  useEffect(() => {
    if (!currentUser) {
      router.replace('/');
    }
  }, [currentUser, router]);

  const handleLogout = () => {
    dispatch(logout());
    enqueueSnackbar('Logged out successfully', { variant: 'info' });
    router.push('/');
  };

  if (!currentUser) {
    return (
      <div className="auth-page">
        <p>Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1 className="auth-title">Dashboard</h1>

        <p className="welcome">
          Welcome {currentUser.username}, You can browse our product catalog.
        </p>

        <div className="info">
          <span className="info-label">Username</span>
          <p className="info-value">{currentUser.username}</p>
        </div>

        <div className="info">
          <span className="info-label">Email</span>
          <p className="info-value">{currentUser.email}</p>
        </div>

        <div className="button-row">
          <Link href="/products-page" className="button button-primary">
            Back to Product Catalog
          </Link>

          <button onClick={handleLogout} className="button button-danger">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
