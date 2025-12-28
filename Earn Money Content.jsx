import React from 'react';
import { DollarSign, Laptop, Camera, Edit3, Users, AlertTriangle, CheckCircle, Briefcase } from 'lucide-react';

const EarnMoney = () => {
  const earningIdeas = [
    {
      icon: Laptop,
      title: 'Online Tutoring',
      description: 'Help younger students with subjects you\'re good at. Math, science, languages - if you know it, you can teach it online.',
      ageReq: '14+',
      potential: '$15-30/hour',
      difficulty: 'Easy'
    },
    {
      icon: Camera,
      title: 'Social Media Content',
      description: 'Create content for TikTok, Instagram, or YouTube. Build an audience and earn through ad revenue or sponsorships.',
      ageReq: '13+ (with parent permission)',
      potential: 'Varies',
      difficulty: 'Medium'
    },
    {
      icon: Edit3,
      title: 'Freelance Writing',
      description: 'Write blog posts, product descriptions, or social media content for small businesses. Practice your writing skills and earn.',
      ageReq: '16+',
      potential: '$20-50/article',
      difficulty: 'Medium'
    },
    {
      icon: Users,
      title: 'Pet Sitting & Dog Walking',
      description: 'Love animals? Offer pet sitting or dog walking services in your neighborhood. Reliable and flexible way to earn.',
      ageReq: '13+',
      potential: '$10-25/visit',
      difficulty: 'Easy'
    },
    {
      icon: Briefcase,
      title: 'Lawn Care & Yard Work',
      description: 'Mow lawns, rake leaves, or help with gardening. Great outdoor work that neighbors always need help with.',
      ageReq: '14+',
      potential: '$20-40/yard',
      difficulty: 'Easy'
    },
    {
      icon: DollarSign,
      title: 'Sell Crafts Online',
      description: 'Good at making things? Sell handmade crafts, art, or digital designs on Etsy or local markets.',
      ageReq: '13+ (with parent account)',
      potential: 'Varies',
      difficulty: 'Medium'
    }
  ];

  const scamWarnings = [
    'Never pay money to get a job - real jobs pay YOU',
    'Avoid "get rich quick" schemes promising easy money',
    'Don\'t share personal information (SSN, bank details) without parent approval',
    'Be skeptical of jobs that sound too good to be true',
    'Never meet strangers alone - always tell parents where you\'re going'
  ];

  const skills = [
    { skill: 'Graphic Design', tools: 'Canva, Figma' },
    { skill: 'Video Editing', tools: 'CapCut, iMovie' },
    { skill: 'Coding', tools: 'Python, JavaScript' },
    { skill: 'Photography', tools: 'Smartphone, DSLR' }
  ];

  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <DollarSign className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--accent-strong)' }} />
            <h1 className="heading-1 mb-6">Earn Money as a Teen</h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Discover safe, legit ways to earn money as a teenager. From online opportunities to local gigs - find what works for you!
            </p>
          </div>
        </div>
      </section>

      {/* Earning Ideas */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">6 Legit Ways Teens Can Earn Money</h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              All vetted for safety and age-appropriateness
            </p>
          </div>

          <div className="content-grid">
            {earningIdeas.map((idea, index) => {
              const Icon = idea.icon;
              return (
                <div key={index} className="content-card">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--accent-wash)' }}>
                    <Icon className="w-6 h-6" style={{ color: 'var(--accent-strong)' }} />
                  </div>
                  <h3 className="heading-3 mb-3">{idea.title}</h3>
                  <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {idea.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                      {idea.ageReq}
                    </span>
                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                      {idea.potential}
                    </span>
                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                      {idea.difficulty}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills to Learn */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-2 mb-6 text-center">Skills That Pay</h2>
            <p className="body-large text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
              Learn these valuable skills to increase your earning potential
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {skills.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="heading-3 mb-2">{item.skill}</h3>
                  <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                    <strong>Tools:</strong> {item.tools}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Safety Warning Section */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto bg-red-50 border-2 border-red-200 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <h2 className="heading-2" style={{ color: 'rgb(185, 28, 28)' }}>Avoid Scams - Stay Safe!</h2>
            </div>
            <p className="body-medium mb-6" style={{ color: 'rgb(127, 29, 29)' }}>
              Unfortunately, scammers often target teens. Follow these rules to stay safe:
            </p>
            <ul className="space-y-3">
              {scamWarnings.map((warning, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span className="body-medium" style={{ color: 'rgb(127, 29, 29)' }}>{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 shadow-lg text-center">
            <h2 className="heading-2 mb-4">Ready to Start Earning?</h2>
            <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
              Pick one earning idea from above and start this week. Even $20/week adds up to over $1,000 per year!
            </p>
            <a href="/calculator" className="btn-primary">
              Calculate Your Earning Goals
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EarnMoney;