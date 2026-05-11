import { motion } from 'motion/react';
import { Send, Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    email: '',
    service: 'High-CTR Thumbnails',
    details: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I'm ${formData.name}.%0A%0AEmail: ${formData.email}%0AChannel: ${formData.url}%0AService: ${formData.service}%0ADetails: ${formData.details}`;
    window.open(`https://wa.me/918552813658?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-[3.5rem] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-20 bg-gradient-to-br from-brand-purple/20 to-transparent">
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-5xl md:text-7xl font-black mb-8"
              >
                Let’s Build <br /> Your <span className="text-gradient">Viral</span> Brand
              </motion.h2>
              <p className="text-xl text-white/60 mb-12 leading-relaxed">
                Stop leaving views on the table. Join the elite group of creators who scale with data-driven visuals.
              </p>

              <div className="space-y-6">
                <a href="mailto:ghenekarshantanu@gmail.com" className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center group-hover:bg-brand-blue group-hover:text-black transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-white/30">Email Us</p>
                    <p className="text-xl font-bold">ghenekarshantanu@gmail.com</p>
                  </div>
                </a>
                <a href="https://wa.me/918552813658" target="_blank" rel="noreferrer" className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center group-hover:bg-brand-purple group-hover:text-black transition-all">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-white/30">WhatsApp</p>
                    <p className="text-xl font-bold">+91 85528 13658</p>
                  </div>
                </a>
              </div>

              <div className="mt-16 pt-12 border-t border-white/10">
                <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-6">Social Intelligence</p>
                <div className="flex gap-4">
                  {[Instagram, Send, MessageCircle].map((Icon, i) => (
                    <button key={i} className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <Icon className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-12 lg:p-20 bg-white/5 backdrop-blur-sm">
              <h3 className="text-3xl font-black mb-8 text-white">Send Your Details</h3>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors"
                      placeholder="John Wick"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">Channel URL</label>
                    <input
                      type="text"
                      value={formData.url}
                      onChange={(e) => setFormData({...formData, url: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors"
                      placeholder="youtube.com/@channel"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors"
                    placeholder="john@wick.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">What do you need?</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors appearance-none"
                  >
                    <option className="bg-black">High-CTR Thumbnails</option>
                    <option className="bg-black">Full Brand Overhaul</option>
                    <option className="bg-black">Video Editing Bundle</option>
                    <option className="bg-black">Custom Request</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">Project Details</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors resize-none"
                    placeholder="Tell us about your goals..."
                  />
                </div>
                <button className="w-full py-3.5 text-sm bg-white text-black font-bold rounded-xl hover:bg-brand-blue hover:text-white transition-all transform active:scale-95 flex items-center justify-center gap-2">
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
