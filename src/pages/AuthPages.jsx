import { useState } from 'react';
import { supabase } from '../lib/supabase';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';

export default function AuthPages() {
  const [currentPage, setCurrentPage] = useState('login');

  return currentPage === 'login' ? (
    <LoginPage onSwitchToSignup={() => setCurrentPage('signup')} />
  ) : (
    <SignupPage onSwitchToLogin={() => setCurrentPage('login')} />
  );
}
