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
      <div className="auth-container">
        <p>Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Dashboard</h1>

        <p className="welcome-banner">
          Welcome {currentUser.username}, You can browse our product catalog.
        </p>

        <div className="info-group">
          <span className="info-label">Username</span>
          <p className="info-value">{currentUser.username}</p>
        </div>

        <div className="info-group">
          <span className="info-label">Email</span>
          <p className="info-value">{currentUser.email}</p>
        </div>

        <div className="button-group">
          <Link href="/products-page" className="btn btn-primary">
            Back to Product Catalog
          </Link>

          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
