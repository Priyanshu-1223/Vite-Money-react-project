import React from 'react';
import { PiggyBank, ShoppingBag, Smartphone, Coffee, BookOpen, TrendingDown } from 'lucide-react';

const SaveMoney = () => {
  const savingTips = [
    {
      icon: PiggyBank,
      title: 'The 50/30/20 Rule',
      description: 'Save 50% of your money, use 30% for fun stuff, and keep 20% as emergency savings. Simple and effective for teens!',
      example: 'If you earn $100: Save $50, spend $30 on wants, keep $20 for emergencies'
    },
    {
      icon: ShoppingBag,
      title: 'Smart Shopping Habits',
      description: 'Always wait 24 hours before buying something you want. This helps avoid impulse purchases and saves money.',
      example: 'Want new sneakers? Wait a day. You might realize you don\'t need them or find them cheaper elsewhere.'
    },
    {
      icon: Smartphone,
      title: 'Track Your Spending',
      description: 'Use your phone notes or a simple app to write down every purchase. You\'ll be surprised where money goes!',
      example: 'Track for one week: $5 snacks, $10 movie, $15 game. That\'s $30 you could have saved.'
    },
    {
      icon: Coffee,
      title: 'Cut Small Expenses',
      description: 'Small daily purchases add up fast. Making coffee at home or bringing lunch can save hundreds per year.',
      example: 'Skip one $5 coffee daily = $150/month = $1,800/year in savings!'
    },
    {
      icon: BookOpen,
      title: 'Use Free Resources',
      description: 'Instead of buying, use libraries for books, free events for entertainment, and hand-me-downs when possible.',
      example: 'Library books, free concerts in parks, swap clothes with friends'
    },
    {
      icon: TrendingDown,
      title: 'Avoid Subscription Traps',
      description: 'Cancel subscriptions you don\'t use. $10/month subscriptions = $120/year wasted if unused.',
      example: 'Review all subscriptions monthly. Keep only what you truly use.'
    }
  ];

  const quickWins = [
    'Set up automatic transfers to savings account',
    'Use cashback apps when shopping online',
    'Buy generic brands instead of name brands',
    'Pack your own lunch instead of buying',
    'Share streaming service accounts with family',
    'Buy used or refurbished instead of brand new'
  ];

  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <PiggyBank className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--accent-strong)' }} />
            <h1 className="heading-1 mb-6">Save Money as a Teen</h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Learn simple, practical ways to save money from your allowance, part-time job, or gifts. These tips work even if you're just starting out!
            </p>
          </div>
        </div>
      </section>

      {/* Main Saving Tips */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">6 Essential Saving Strategies</h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Start with these proven methods that actually work for teens
            </p>
          </div>

          <div className="content-grid">
            {savingTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="content-card">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--accent-wash)' }}>
                    <Icon className="w-6 h-6" style={{ color: 'var(--accent-strong)' }} />
                  </div>
                  <h3 className="heading-3 mb-3">{tip.title}</h3>
                  <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {tip.description}
                  </p>
                  <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded">
                    <p className="body-small" style={{ color: 'var(--text-body)' }}>
                      <strong>Example:</strong> {tip.example}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Wins Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-2 mb-6 text-center">Quick Saving Wins</h2>
            <p className="body-large text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
              Easy actions you can take today to start saving immediately
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {quickWins.map((win, index) => (
                <div key={index} className="bg-white p-4 rounded-lg border border-gray-200 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: 'var(--gradient-button)' }}>
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <p className="body-medium" style={{ color: 'var(--text-body)' }}>{win}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Savings Challenge */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 shadow-lg text-center">
            <h2 className="heading-2 mb-4">30-Day Savings Challenge</h2>
            <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
              Try this simple challenge: Save $1 on day 1, $2 on day 2, $3 on day 3... by day 30, you'll have saved <strong>$465</strong>!
            </p>
            <div className="bg-green-50 p-6 rounded-xl mb-6">
              <p className="text-3xl font-bold mb-2" style={{ color: 'var(--accent-text)' }}>$465</p>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>Total savings after 30 days</p>
            </div>
            <a href="/calculator" className="btn-primary">
              Calculate Your Savings
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SaveMoney;