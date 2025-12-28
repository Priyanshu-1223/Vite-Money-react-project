import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wallet } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/save', label: 'Save Money' },
    { path: '/earn', label: 'Earn Money' },
    { path: '/budget', label: 'Budget' },
    { path: '/blog', label: 'Blog' },
    { path: '/about', label: 'About' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-6 mb-4 md:mx-6">
        <div className="bg-white/60 backdrop-blur-xl border border-gray-200/50 rounded-full shadow-sm">
          <div className="px-4 md:px-6 py-3">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-button)' }}>
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <span className="hidden sm:inline">TeenMoney</span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* CTA Button (Desktop) */}
              <Link to="/calculator" className="hidden md:inline-flex btn-primary">
                Calculator
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
              <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    to="/calculator"
                    className="btn-primary mt-2"
                    onClick={() => setIsOpen(false)}
                  >
                    Calculator
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;