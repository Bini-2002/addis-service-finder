
import React from 'react';
import { useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  if (isDashboard) return null;

  return (
    <footer className="bg-white dark:bg-background-dark pt-20 pb-10 border-t border-primary/5 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-icons-round text-lg">handyman</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Addis<span className="text-primary">Pros</span></span>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-sm mb-6">
              Connecting Addis Ababa's finest professionals with people who need high-quality services. Built for the community, by the community.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
                <span className="material-icons-round text-xl">public</span>
              </a>
              <a className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
                <span className="material-icons-round text-xl">alternate_email</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">For Customers</h4>
            <ul className="space-y-4 text-sm text-neutral-600 dark:text-neutral-400">
              <li><a className="hover:text-primary transition-colors" href="#">How it works</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Safety measures</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Pricing guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">For Professionals</h4>
            <ul className="space-y-4 text-sm text-neutral-600 dark:text-neutral-400">
              <li><a className="hover:text-primary transition-colors" href="#">Join as a pro</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Success stories</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Pro resources</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-neutral-600 dark:text-neutral-400">
              <li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Blog</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-500">© 2024 AddisPros Marketplace. All rights reserved.</p>
          <div className="flex gap-8 text-xs text-neutral-500">
            <a className="hover:text-primary" href="#">Privacy Policy</a>
            <a className="hover:text-primary" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
