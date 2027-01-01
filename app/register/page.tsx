'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSnackbar } from 'notistack';
import { registerSchema, RegisterFormData } from '../schemas/authSchema';
import { registerUser } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/store';

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { users, currentUser } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  // Prevent logged-in users from visiting "/register"
  useEffect(() => {
    if (currentUser) {
      router.replace('/dashboard');
    }
  }, [currentUser, router]);

  const onSubmit = (data: RegisterFormData) => {
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === data.email.trim().toLowerCase()
    );
    if (emailExists) {
      enqueueSnackbar('Account with same email already exists', {
        variant: 'error',
      });
      return;
    }

    const usernameExists = users.some(
      (u) => u.username.toLowerCase() === data.username.trim().toLowerCase()
    );
    if (usernameExists) {
      enqueueSnackbar(
        'This username is already taken please choose another one',
        { variant: 'error' }
      );
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      email: data.email.trim(),
      username: data.username.trim(),
      password: data.password,
    };

    dispatch(registerUser(newUser));
    enqueueSnackbar('Account created successfully!', { variant: 'success' });
    router.push('/dashboard');
  };

  if (currentUser) return null;

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit(onSubmit)} className="auth-card">
        <h1 className="auth-title">Create Account</h1>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            {...register('email')}
            className="form-input"
          />
          {errors.email && (
            <p className="error-text">{errors.email.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            type="text"
            placeholder="Choose a unique username"
            {...register('username')}
            className="form-input"
          />
          {errors.username && (
            <p className="error-text">{errors.username.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            placeholder="Minimum 6 characters"
            {...register('password')}
            className="form-input"
          />
          {errors.password && (
            <p className="error-text">{errors.password.message}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            placeholder="Re-enter password"
            {...register('confirmPassword')}
            className="form-input"
          />
          {errors.confirmPassword && (
            <p className="error-text">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-primary btn-full">
          Submit
        </button>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link href="/" className="auth-link">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
