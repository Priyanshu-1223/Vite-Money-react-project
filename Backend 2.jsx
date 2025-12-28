import React from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Mail, BookOpen, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-button)' }}>
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                TeenMoney
              </span>
            </div>
            <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
              Empowering teens and students with smart money habits for a brighter financial future.
            </p>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              <Heart className="w-4 h-4" style={{ color: 'var(--accent-strong)' }} />
              <span>Made for teens, by financial educators</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/save" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  Save Money Tips
                </Link>
              </li>
              <li>
                <Link to="/earn" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  Earn Money Ideas
                </Link>
              </li>
              <li>
                <Link to="/budget" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  Budgeting Guide
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  Savings Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  <BookOpen className="w-4 h-4 inline mr-1" />
                  Money Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  About Us
                </Link>
              </li>
              <li>
                <a href="mailto:contact@teenmoney.com" className="body-small hover:text-green-600 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                  <Mail className="w-4 h-4 inline mr-1" />
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="body-small" style={{ color: 'var(--text-body)' }}>
              <strong>Disclaimer:</strong> All content on this website is for educational purposes only. TeenMoney does not provide professional financial advice. Always consult with parents or guardians before making financial decisions.
            </p>
          </div>
          <div className="text-center">
            <p className="body-small" style={{ color: 'var(--text-muted)' }}>
              © {currentYear} TeenMoney. All rights reserved. Built with care for the next generation.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;