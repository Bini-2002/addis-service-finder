
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  if (isDashboard) return null;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-icons-round">handyman</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-neutral-800 dark:text-white">
              Addis<span className="text-primary">Pros</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link to="/listings" className="text-sm font-medium hover:text-primary transition-colors">Browse Services</Link>
            <Link to="/auth" className="px-5 py-2.5 rounded-full bg-primary/10 text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all">
              Login
            </Link>
            <Link to="/auth" className="px-5 py-2.5 rounded-full bg-primary text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
              Join as Pro
            </Link>
          </div>
          
          <div className="md:hidden">
            <span className="material-icons-round text-neutral-700 dark:text-white">menu</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
