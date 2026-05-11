import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Layers } from 'lucide-react';

const categories = ['All', 'Thumbnails', 'Gaming', 'Podcast', 'Social', 'Branding'];

const portfolioItems = [
  { id: 1, title: 'Epic Survival Challenge', category: 'Thumbnails', img: 'https://picsum.photos/seed/thumb1/600/400', tag: 'CTR 12.8%' },
  { id: 2, title: 'Warzone Best Loadout', category: 'Gaming', img: 'https://picsum.photos/seed/thumb2/600/400', tag: 'Viral' },
  { id: 3, title: 'Future of AI Podcast', category: 'Podcast', img: 'https://picsum.photos/seed/thumb3/600/400', tag: 'Premium' },
  { id: 4, title: 'Brand Identity Concept', category: 'Branding', img: 'https://picsum.photos/seed/thumb4/600/400', tag: 'Luxury' },
  { id: 5, title: '100 Days in Hardcore', category: 'Gaming', img: 'https://picsum.photos/seed/thumb5/600/400', tag: 'Top Tier' },
  { id: 6, title: 'How to Scale Business', category: 'Thumbnails', img: 'https://picsum.photos/seed/thumb6/600/400', tag: 'CTR Boost' },
  { id: 7, title: 'Fitness Story Kit', category: 'Social', img: 'https://picsum.photos/seed/thumb7/600/400', tag: 'Sleek' },
  { id: 8, title: 'Movie Character Reveal', category: 'Social', img: 'https://picsum.photos/seed/thumb8/600/400', tag: 'Cinematic' },
  { id: 9, title: 'Crypto Market Update', category: 'Thumbnails', img: 'https://picsum.photos/seed/thumb9/600/400', tag: 'High CTR' },
  { id: 10, title: 'Cyberpunk Event Poster', category: 'Branding', img: 'https://picsum.photos/seed/thumb10/600/400', tag: 'Artistic' },
  { id: 11, title: 'Solo Leveling Guide', category: 'Gaming', img: 'https://picsum.photos/seed/thumb11/600/400', tag: 'Pro' },
  { id: 12, title: 'Design Secrets Uncut', category: 'Podcast', img: 'https://picsum.photos/seed/thumb12/600/400', tag: 'Featured' },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-32 bg-black/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-brand-purple font-black uppercase tracking-[0.3em] text-xs mb-4"
            >
              Our Gallery
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black"
            >
              Proven <span className="text-gradient">Results</span>
            </motion.h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-white text-black scale-110 shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-brand-blue text-[10px] font-black uppercase rounded-full text-white">
                      {item.tag}
                    </span>
                    <span className="text-[10px] text-white/50 uppercase font-black tracking-widest">
                      {item.category}
                    </span>
                  </div>
                  <h4 className="text-2xl font-black text-white">{item.title}</h4>
                  <div className="mt-4 flex items-center gap-4">
                    <button className="flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-white transition-colors">
                      <ExternalLink className="w-4 h-4" /> View Project
                    </button>
                  </div>
                </div>

                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 text-center">
          <button className="px-12 py-5 glass border-white/10 rounded-2xl font-black hover:bg-white hover:text-black transition-all">
            Unlock Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
