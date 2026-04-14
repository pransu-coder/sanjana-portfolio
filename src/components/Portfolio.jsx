import React from 'react';

const Portfolio = () => {
  // Array of 15 images from your public/folder/
  const images = Array.from({ length: 15 }, (_, i) => `/folder/img-${i + 1}.jpeg`);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center md:text-left">
          <span className="text-indigo-600 font-black uppercase tracking-widest text-xs">Project Gallery</span>
          <h2 className="text-5xl font-black text-slate-900  italic mt-2">Selected Work.</h2>
        </div>

        {/* Gallery Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <div key={i} className="break-inside-avoid group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
              <img 
                src={src} 
                alt={`Project ${i + 1}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
           <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">End of Gallery</p>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
