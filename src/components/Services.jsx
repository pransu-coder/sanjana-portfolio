import React from 'react';
import { Camera, BarChart, MessageSquare, Heart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Content Creation',
      desc: 'Creating eye-catching posts, reels, and stories for your brand.',
      icon: <Camera className="text-indigo-600" size={24} />,
    },
    {
      title: 'Strategy & Growth',
      desc: 'Building a custom plan to increase your followers and reach.',
      icon: <BarChart className="text-indigo-600" size={24} />,
    },
    {
      title: 'Engagement',
      desc: 'Managing your community and replying to your audience.',
      icon: <MessageSquare className="text-indigo-600" size={24} />,
    },
    {
      title: 'Influencer Marketing',
      desc: 'Connecting you with the right people to promote your brand.',
      icon: <Heart className="text-indigo-600" size={24} />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h3 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Services</h3>
          <h2 className="text-4xl font-bold text-slate-900">What I Can Do For You</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm mb-6">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
