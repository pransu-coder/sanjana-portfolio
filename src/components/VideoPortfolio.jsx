import React, { useRef } from 'react';

const VideoCard = ({ src, title }) => {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented:", error);
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="break-inside-avoid mb-6 group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-2xl"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
        <h4 className="text-white font-black text-lg tracking-tight">{title}</h4>
        <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest">Hover to Preview</p>
      </div>
    </div>
  );
};

const VideoPortfolio = () => {
  const videoEdits = [
    { src: '/video/vid-1.mp4', title: 'Creative Reel' },
    { src: '/video/vid-2.mp4', title: 'Brand Story' },
    { src: '/video/vid-3.mp4', title: 'Social Campaign' },
    { src: '/video/vid-4.mp4', title: 'Product Edit' },
    { src: '/video/vid-5.mp4', title: 'Client Project' },
  ];

  return (
    <section id="video-edits" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center md:text-left">
          <span className="text-indigo-600 font-black uppercase tracking-widest text-xs">Video Edits</span>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter italic mt-2">Selected Edits.</h2>
        </div>

        {/* Masonry Gallery for Videos to respect original sizes */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {videoEdits.map((video, index) => (
            <VideoCard key={index} src={video.src} title={video.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoPortfolio;
