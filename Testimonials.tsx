import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Jimmy "MrBeast" Donaldson',
    role: 'YouTube Creator',
    img: 'https://picsum.photos/seed/p1/100/100',
    content: 'This team is legendary. Our CTR jumped by nearly 4% on the main channel after switching to their designs. Clean, fast, and viral.',
    rating: 5
  },
  {
    name: 'Sarah Chen',
    role: 'Tech Podcast Host',
    img: 'https://picsum.photos/seed/p2/100/100',
    content: 'The branding work they did for my podcast was transformative. We saw a 30% increase in subscribers within the first month. Incredible eyes for detail.',
    rating: 5
  },
  {
    name: 'Alex Volkov',
    role: 'Pro Gamer',
    img: 'https://picsum.photos/seed/p3/100/100',
    content: 'I have worked with dozens of designers, but Lumina is in a class of their own. They understand the gaming aesthetic like no one else.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            What the <span className="text-gradient">Elites</span> Say
          </motion.h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            We work with the worlds top creators and brands to define the next generation of visual content.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-[2.5rem] relative group"
            >
              <div className="absolute top-8 right-8">
                <Quote className="w-10 h-10 text-white/5" />
              </div>
              
              <div className="flex items-center gap-1 text-brand-blue mb-6">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-lg text-white/80 mb-8 leading-relaxed italic">
                "{r.content}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <img
                  src={r.img}
                  alt={r.name}
                  className="w-12 h-12 rounded-full border-2 border-brand-purple"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold">{r.name}</h4>
                  <p className="text-xs text-white/40 font-black tracking-widest uppercase">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
