import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { authService } from '@/lib/auth';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { user: currentUser } = await authService.getCurrentUser();
      setUser(currentUser);

      if (currentUser) {
        const { data } = await authService.getUserProfile(currentUser.id);
        setUserProfile(data);
      }
    };

    getUser();

    // Subscribe to auth state changes
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setUser(session.user);
        getUser();
      } else {
        setUser(null);
        setUserProfile(null);
      }
    });

    return () => {
      data?.subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await authService.signOut();
    setUser(null);
    setUserProfile(null);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-blue-600">
            PataNyumba
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Browse Properties
            </Link>
            {user && userProfile?.user_type === 'landlord' && (
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">
                Dashboard
              </Link>
            )}
            {user && (
              <Link href="/messages" className="text-gray-700 hover:text-blue-600">
                Messages
              </Link>
            )}

            {user ? (
              <div className="flex gap-4 items-center">
                <span className="text-sm text-gray-700">
                  {userProfile?.full_name}
                </span>
                <button
                  onClick={handleLogout}
                  className="btn-primary text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link href="/auth/signin" className="btn-secondary text-sm">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="btn-primary text-sm">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Browse Properties
            </Link>
            {user && userProfile?.user_type === 'landlord' && (
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">
                Dashboard
              </Link>
            )}
            {user && (
              <Link href="/messages" className="text-gray-700 hover:text-blue-600">
                Messages
              </Link>
            )}
            {user ? (
              <button
                onClick={handleLogout}
                className="btn-primary text-sm w-full"
              >
                Logout
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <Link href="/auth/signin" className="btn-secondary text-sm text-center">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="btn-primary text-sm text-center">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
