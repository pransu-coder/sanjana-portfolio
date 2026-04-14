import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-3xl p-12 md:p-20 text-center space-y-8 shadow-2xl relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight relative z-10">
            Let's Work Together <br /> on Your Next Big Thing.
          </h2>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto relative z-10">
            Ready to take your social media to the next level? Send me a message and let's discuss your project.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-10 pt-6 text-white relative z-10">
            <a href="mailto:sanjum1607@gmail.com" className="flex items-center gap-3 hover:text-indigo-200 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all">
                <Mail size={22} />
              </div>
              <span className="font-bold text-lg">sanjum1607@gmail.com</span>
            </a>
            <a href="tel:8766304548" className="flex items-center gap-3 hover:text-indigo-200 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all">
                <Phone size={22} />
              </div>
              <span className="font-bold text-lg">8766304548</span>
            </a>
          </div>
          
          <div className="pt-8 relative z-10">
            <a 
              href="https://wa.me/918766304548" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-indigo-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-lg inline-flex items-center gap-2"
            >
              <MessageCircle size={22} /> Message on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Icon */}
      <a 
        href="https://wa.me/918766304548" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce duration-[3000ms]"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>
    </section>
  );
};

export default Contact;
