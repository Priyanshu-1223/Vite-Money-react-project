import React from 'react';
import { Link } from 'react-router-dom';
import { PiggyBank, TrendingUp, Calculator, BookOpen, ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: PiggyBank,
      title: 'Save Money',
      description: 'Learn simple strategies to save money from allowance, part-time jobs, and everyday expenses.',
      link: '/save',
      color: '#8FEC78'
    },
    {
      icon: TrendingUp,
      title: 'Earn Money',
      description: 'Discover safe and legit ways teens can earn money through skills, hobbies, and small jobs.',
      link: '/earn',
      color: '#81DD67'
    },
    {
      icon: Calculator,
      title: 'Budget Better',
      description: 'Master simple budgeting techniques to track spending and reach your financial goals faster.',
      link: '/budget',
      color: '#8FEC78'
    }
  ];

  const benefits = [
    'Start building wealth early',
    'Avoid common money mistakes',
    'Gain financial independence',
    'Prepare for college expenses'
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-hero)', paddingTop: '7rem', paddingBottom: '3rem' }}>
        <div className="container text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              Smart Money Tips for Teens
            </h1>
            <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
              Learn how to save, earn, and budget your money like a pro. Start building healthy financial habits that will last a lifetime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/save" className="btn-primary">
                Start Learning
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/calculator" className="btn-secondary">
                Try Calculator
              </Link>
            </div>

            {/* Quick Benefits */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 justify-center">
                  <CheckCircle className="w-5 h-5" style={{ color: 'var(--accent-strong)' }} />
                  <span className="body-small" style={{ color: 'var(--text-secondary)' }}>
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section className="py-20" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Three Steps to Financial Success</h2>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Everything you need to take control of your money
            </p>
          </div>

          <div className="content-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link to={feature.link} key={index} className="content-card" style={{ textDecoration: 'none' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: feature.color + '20' }}>
                    <Icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <h3 className="heading-3 mb-3">{feature.title}</h3>
                  <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {feature.description}
                  </p>
                  <div className="flex items-center" style={{ color: 'var(--accent-text)' }}>
                    <span className="font-medium">Learn more</span>
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Start Now Section */}
      <section className="py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-2 mb-6">Why Start Learning About Money Now?</h2>
            <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
              The habits you build today will shape your financial future. Teens who learn money management early are more likely to avoid debt, save for goals, and make smarter financial decisions.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="text-4xl font-bold mb-2" style={{ color: 'var(--accent-strong)' }}>85%</div>
                <p className="body-small" style={{ color: 'var(--text-secondary)' }}>of teens wish they learned about money earlier</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="text-4xl font-bold mb-2" style={{ color: 'var(--accent-strong)' }}>3x</div>
                <p className="body-small" style={{ color: 'var(--text-secondary)' }}>more likely to reach savings goals with a budget</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="text-4xl font-bold mb-2" style={{ color: 'var(--accent-strong)' }}>$1000+</div>
                <p className="body-small" style={{ color: 'var(--text-secondary)' }}>average savings possible in first year</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div className="max-w-2xl mx-auto text-center bg-white border border-gray-200 rounded-2xl p-8 md:p-12 shadow-lg">
            <BookOpen className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--accent-strong)' }} />
            <h2 className="heading-2 mb-4">Ready to Take Control of Your Money?</h2>
            <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
              Join thousands of teens learning smart money habits. Start with our beginner-friendly guides and tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/save" className="btn-primary">
                Start Saving Today
              </Link>
              <Link to="/blog" className="btn-secondary">
                Read Blog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;