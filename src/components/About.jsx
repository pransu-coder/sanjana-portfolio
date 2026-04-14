import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-white rounded-3xl -rotate-3 shadow-md"></div>
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" 
                alt="Sanjana Mishra working" 
                className="relative z-10 w-full aspect-video lg:aspect-[4/3] object-cover rounded-3xl shadow-lg" 
              />
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 space-y-6">
            <h3 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">About Me</h3>
            <h2 className="text-4xl font-bold text-slate-900 leading-tight">
              A Creative Mind for <br /> Your Social Presence.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              I started my journey as a Social Media Manager a year ago, driven by my love for creative storytelling. I enjoy working with brands to make their social media pages more lively and engaging.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              From designing eye-catching posts to writing captions that people love to read, I handle it all with care. I'm always learning and staying up to date with the latest social media trends.
            </p>
            
            <div className="pt-4 flex gap-8">
              <div>
                <div className="text-2xl font-bold text-slate-900">1 Year</div>
                <div className="text-slate-500 text-sm">Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">10+</div>
                <div className="text-slate-500 text-sm">Projects Done</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
