import { motion } from 'motion/react';
import { Check, Zap, Rocket, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    icon: Rocket,
    price: '₹599',
    desc: 'Perfect for upcoming creators.',
    features: ['3 Premium Thumbnails', 'High Resolution Files', '2 Revisions', '48h Delivery', 'Source Files (PSD)'],
    color: 'from-blue-500/10 to-brand-blue/5',
    button: 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
  },
  {
    name: 'Professional',
    icon: Zap,
    price: '₹1,599',
    desc: 'The best value for growing channels.',
    features: ['10 Premium Thumbnails', 'Social Media Banner', 'Unlimited Revisions', '24h Delivery', 'A/B Testing Support', 'Dedicated Designer'],
    featured: true,
    color: 'from-brand-purple/20 to-brand-blue/10',
    button: 'bg-white text-black hover:bg-brand-blue hover:text-white glow-blue'
  },
  {
    name: 'Agency Elite',
    icon: Crown,
    price: '₹4,999',
    desc: 'For brands and large production teams.',
    features: ['Unlimited Monthly Designs', 'Thumbnail Strategy', 'Reels & Shorts Editing', 'Full Brand Identity', 'Priority Support', 'Video Concept Consult'],
    color: 'from-amber-500/10 to-yellow-500/5',
    button: 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Invest in <span className="text-gradient">Growth</span>
          </motion.h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Choose a plan that matches your ambition. No hidden fees, just raw performance visuals.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`p-10 glass rounded-[3rem] relative overflow-hidden flex flex-col ${
                p.featured ? 'border-brand-blue/50 scale-105 z-10 shadow-2xl' : 'border-white/5 hover:border-white/10 transition-colors'
              }`}
            >
              {p.featured && (
                <div className="absolute top-6 right-8 bg-brand-blue text-white px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <div className={`w-12 h-12 bg-gradient-to-br ${p.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-black mb-2">{p.name}</h3>
                <p className="text-white/50 text-sm">{p.desc}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-black">{p.price}</span>
                <span className="text-white/30 text-sm">/ {p.name === 'Agency Elite' ? 'month' : 'bundle'}</span>
              </div>

              <div className="flex-1 space-y-4 mb-10">
                {p.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-white/5 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-brand-blue" />
                    </div>
                    <span className="text-sm text-white/70">{f}</span>
                  </div>
                ))}
              </div>

              <Link 
                to={`/plan/${p.name.toLowerCase().replace(' ', '-')}`}
                className={`w-full py-5 rounded-2xl font-black text-sm text-center block transition-all transform hover:scale-105 active:scale-95 ${p.button}`}
              >
                Choose {p.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
