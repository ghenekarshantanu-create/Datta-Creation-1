import { motion } from 'motion/react';
import { 
  Youtube, 
  Gamepad2, 
  Mic2, 
  Share2, 
  Palette, 
  Video, 
  Smartphone, 
  AppWindow 
} from 'lucide-react';

const services = [
  {
    title: 'YouTube Thumbnails',
    desc: 'High-energy, click-driven designs for every niche.',
    icon: Youtube,
    color: 'from-red-500/20 to-brand-red/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(255,75,43,0.3)]'
  },
  {
    title: 'Gaming Artwork',
    desc: 'Intense thumbnails & banners for streamers and pro players.',
    icon: Gamepad2,
    color: 'from-brand-blue/20 to-brand-purple/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(0,210,255,0.3)]'
  },
  {
    title: 'Podcast Covers',
    desc: 'Professional artwork that tells your story perfectly.',
    icon: Mic2,
    color: 'from-amber-500/20 to-orange-500/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]'
  },
  {
    title: 'Social Graphics',
    desc: 'Standout posts and stories for Instagram, Twitter & more.',
    icon: Share2,
    color: 'from-brand-purple/20 to-indigo-500/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(157,80,187,0.3)]'
  },
  {
    title: 'Poster Design',
    desc: 'Cinematic posters for events, movies or collectibles.',
    icon: Palette,
    color: 'from-emerald-500/20 to-teal-500/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]'
  },
  {
    title: 'Video Editing',
    desc: 'Cinematic storytelling with professional color grading.',
    icon: Video,
    color: 'from-blue-500/20 to-sky-500/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]'
  },
  {
    title: 'Shorts & Reels',
    desc: 'Viral vertical content designed for high retention.',
    icon: Smartphone,
    color: 'from-fuchsia-500/20 to-pink-500/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(217,70,239,0.3)]'
  },
  {
    title: 'Branding Kits',
    desc: 'Complete identity systems including logos & banners.',
    icon: AppWindow,
    color: 'from-slate-500/20 to-gray-500/10',
    glow: 'group-hover:shadow-[0_0_30px_rgba(100,116,139,0.3)]'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-blue font-black uppercase tracking-[0.3em] text-xs mb-4"
          >
            What We Master
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black"
          >
            Our Creative <span className="text-gradient">Arsenal</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`group relative p-8 glass rounded-[2rem] transition-all duration-500 hover:-translate-y-2 ${s.glow}`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${s.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <s.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              
              <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
