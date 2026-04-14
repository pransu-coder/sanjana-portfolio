import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-white overflow-hidden">
      {/* Friendly background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 skew-x-6 transform origin-top"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10 text-center lg:text-left">
            <div className="inline-block px-4 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold tracking-wide">
              Hey! I'm Sanjana Mishra 👋
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight ">
              Helping Brands <br />
              <span className="text-indigo-600">Stand Out</span> <br />
              on Social Media.
            </h1>
            
            <p className="text-slate-600 text-lg lg:text-xl max-w-lg leading-relaxed mx-auto lg:mx-0">
              I create creative posts and smart strategies to help your business connect with more people and grow online.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
              <a href="#portfolio" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-200">
                See My Work <ArrowRight size={20} />
              </a>
              <a href="#contact" className="px-8 py-4 rounded-xl font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">
                Let's Chat
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-sm">
              <div className="absolute inset-0 bg-indigo-100 rounded-3xl rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                alt="Sanjana Mishra" 
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
