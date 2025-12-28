import React from 'react';
import { Calculator, TrendingUp, Target, Wallet, CheckCircle, AlertCircle } from 'lucide-react';

const Budgeting = () => {
  const budgetingSteps = [
    {
      icon: Wallet,
      step: 'Step 1',
      title: 'Track Your Income',
      description: 'Write down all money you receive: allowance, job earnings, birthday money, etc.',
      example: 'Weekly allowance: $20 + Part-time job: $80 = $100/week total income'
    },
    {
      icon: Calculator,
      step: 'Step 2',
      title: 'List Your Expenses',
      description: 'Track everything you spend money on for one week. Be honest - include snacks, apps, everything!',
      example: 'Food: $15, Entertainment: $10, Transportation: $5, Misc: $10 = $40/week'
    },
    {
      icon: Target,
      step: 'Step 3',
      title: 'Set Savings Goals',
      description: 'Decide how much to save each week or month. Start small and be realistic.',
      example: 'Save $50/week for new laptop ($2,600 in one year)'
    },
    {
      icon: TrendingUp,
      step: 'Step 4',
      title: 'Stick to Your Plan',
      description: 'Review your budget weekly. Adjust as needed. The key is consistency, not perfection!',
      example: 'Check budget every Sunday. Adjust if needed for next week.'
    }
  ];

  const sampleBudgets = [
    {
      title: 'Beginner Budget ($50/week)',
      income: 50,
      breakdown: [
        { category: 'Savings', amount: 25, percentage: 50 },
        { category: 'Spending Money', amount: 15, percentage: 30 },
        { category: 'Emergency Fund', amount: 10, percentage: 20 }
      ]
    },
    {
      title: 'Part-Time Job Budget ($150/week)',
      income: 150,
      breakdown: [
        { category: 'Savings', amount: 75, percentage: 50 },
        { category: 'Spending Money', amount: 45, percentage: 30 },
        { category: 'Emergency Fund', amount: 30, percentage: 20 }
      ]
    }
  ];

  const commonMistakes = [
    { mistake: 'Not tracking small purchases', fix: 'Every dollar counts - track everything!' },
    { mistake: 'Setting unrealistic savings goals', fix: 'Start small and increase gradually' },
    { mistake: 'Forgetting irregular expenses', fix: 'Plan for birthdays, holidays, school events' },
    { mistake: 'No emergency fund', fix: 'Always keep 20% for unexpected needs' }
  ];

  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Calculator className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--accent-strong)' }} />
            <h1 className="heading-1 mb-6">Simple Budgeting for Teens</h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Learn how to create and stick to a budget that actually works. Master money management in 4 simple steps!
            </p>
          </div>
        </div>
      </section>

      {/* Budgeting Steps */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">How to Create Your First Budget</h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Follow these 4 steps to take control of your money
            </p>
          </div>

          <div className="content-grid">
            {budgetingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="content-card">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--accent-wash)' }}>
                      <Icon className="w-6 h-6" style={{ color: 'var(--accent-strong)' }} />
                    </div>
                    <span className="text-sm font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--accent-wash)', color: 'var(--accent-text)' }}>
                      {step.step}
                    </span>
                  </div>
                  <h3 className="heading-3 mb-3">{step.title}</h3>
                  <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {step.description}
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                    <p className="body-small" style={{ color: 'var(--text-body)' }}>
                      <strong>Example:</strong> {step.example}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sample Budgets */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <h2 className="heading-2 mb-8 text-center">Sample Teen Budgets</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {sampleBudgets.map((budget, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                <h3 className="heading-3 mb-4">{budget.title}</h3>
                <div className="bg-green-50 p-4 rounded-lg mb-4">
                  <p className="body-small mb-1" style={{ color: 'var(--text-secondary)' }}>Weekly Income</p>
                  <p className="text-3xl font-bold" style={{ color: 'var(--accent-text)' }}>${budget.income}</p>
                </div>
                <div className="space-y-3">
                  {budget.breakdown.map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-1">
                        <span className="body-medium" style={{ color: 'var(--text-body)' }}>{item.category}</span>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>${item.amount}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            width: `${item.percentage}%`,
                            background: 'var(--gradient-button)'
                          }}
                        ></div>
                      </div>
                      <p className="body-small text-right mt-1" style={{ color: 'var(--text-muted)' }}>{item.percentage}%</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-2 mb-6 text-center">Avoid These Budget Mistakes</h2>
            <div className="space-y-4">
              {commonMistakes.map((item, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="heading-3 mb-2 text-red-600">{item.mistake}</h3>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: 'var(--accent-strong)' }} />
                        <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                          <strong>Fix:</strong> {item.fix}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 shadow-lg text-center">
            <h2 className="heading-2 mb-4">Start Budgeting Today</h2>
            <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
              Use our free savings calculator to plan your budget and see how much you can save!
            </p>
            <a href="/calculator" className="btn-primary">
              Open Calculator
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Budgeting;