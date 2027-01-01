'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSnackbar } from 'notistack';
import { loginSchema, LoginFormData } from './schemas/authSchema';
import { loginSuccess } from './store/authSlice';
import { useAppDispatch, useAppSelector } from './store/store';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { users, currentUser } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // Prevent logged-in users from visiting  this route "/"
  useEffect(() => {
    if (currentUser) {
      router.replace('/dashboard');
    }
  }, [currentUser, router]);

  const onSubmit = (data: LoginFormData) => {
    const input = data.identifier.trim().toLowerCase();

    const matchedUser = users.find(
      (u) =>
        (u.email.toLowerCase() === input || u.username.toLowerCase() === input) &&
        u.password === data.password
    );

    if (!matchedUser) {
      enqueueSnackbar('Credentials you have entered are incorrect', {
        variant: 'error',
      });
      return;
    }

    dispatch(loginSuccess(matchedUser));
    enqueueSnackbar('Login successful!', { variant: 'success' });
    router.push('/dashboard');
  };

  if (currentUser) return null;

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit(onSubmit)} className="auth-card">
        <h1 className="auth-title">Login</h1>

        <div className="form-group">
          <label className="form-label">Email or Username</label>
          <input
            type="text"
            placeholder="Enter email or username"
            {...register('identifier')}
            className="form-input"
          />
          {errors.identifier && (
            <p className="error-text">{errors.identifier.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            {...register('password')}
            className="form-input"
          />
          {errors.password && (
            <p className="error-text">{errors.password.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-primary btn-full">
          Login
        </button>

        <p className="auth-footer">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="auth-link">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
