import React from 'react';
import { Heart, Target, Users, BookOpen, Mail } from 'lucide-react';

const About = () => {
  const mission = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower every teen with the knowledge and tools to make smart financial decisions early in life.'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Honesty, simplicity, and practical advice. No jargon, no complex terms - just real tips that work.'
    },
    {
      icon: Users,
      title: 'Our Approach',
      description: 'We believe financial education should be accessible, engaging, and fun. Learning about money doesn\'t have to be boring!'
    }
  ];

  const whyItMatters = [
    'Most schools don\'t teach practical money management',
    'Teens who learn early avoid costly mistakes later',
    'Good habits formed now last a lifetime',
    'Financial literacy builds confidence and independence'
  ];

  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--accent-strong)' }} />
            <h1 className="heading-1 mb-6">About TeenMoney</h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              We're on a mission to help every teen build healthy money habits that last a lifetime. Financial education should start early, be simple, and actually make sense.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Values, Approach */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="content-grid">
            {mission.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="content-card text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'var(--accent-wash)' }}>
                    <Icon className="w-8 h-8" style={{ color: 'var(--accent-strong)' }} />
                  </div>
                  <h3 className="heading-3 mb-3">{item.title}</h3>
                  <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-2 mb-8 text-center">Why Financial Education Matters</h2>
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
              <ul className="space-y-4">
                {whyItMatters.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: 'var(--gradient-button)' }}>
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <p className="body-large" style={{ color: 'var(--text-body)' }}>{reason}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-2 mb-6 text-center">Our Story</h2>
            <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 shadow-lg">
              <p className="body-large mb-4" style={{ color: 'var(--text-body)' }}>
                TeenMoney was created by a group of financial educators who saw a gap in teen financial literacy. We noticed that while money management is one of the most important life skills, it's rarely taught in schools.
              </p>
              <p className="body-large mb-4" style={{ color: 'var(--text-body)' }}>
                We wanted to change that. Our goal is to provide free, easy-to-understand resources that help teens build confidence with money. No complicated jargon, no boring lectures - just practical advice you can use today.
              </p>
              <p className="body-large" style={{ color: 'var(--text-body)' }}>
                Whether you're earning your first paycheck, saving for something special, or just want to understand money better, we're here to help you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-2 mb-6">What We Believe</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="heading-3 mb-3" style={{ color: 'var(--accent-text)' }}>Start Early</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  The earlier you learn about money, the more prepared you'll be for adult life.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="heading-3 mb-3" style={{ color: 'var(--accent-text)' }}>Keep It Simple</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  Money management doesn't need to be complicated. Simple strategies work best.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="heading-3 mb-3" style={{ color: 'var(--accent-text)' }}>Stay Safe</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  We only recommend legitimate, age-appropriate ways to save and earn money.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="heading-3 mb-3" style={{ color: 'var(--accent-text)' }}>Build Confidence</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  Understanding money gives you power and independence to achieve your goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 shadow-lg text-center">
            <Mail className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--accent-strong)' }} />
            <h2 className="heading-2 mb-4">Get In Touch</h2>
            <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
              Have questions or suggestions? We'd love to hear from you! We're constantly improving our resources based on teen feedback.
            </p>
            <a href="mailto:contact@teenmoney.com" className="btn-primary">
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;