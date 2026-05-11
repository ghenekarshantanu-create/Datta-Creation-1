import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { useState } from 'react';

const plansData = {
  'starter': {
    name: 'Starter',
    price: '₹599',
    desc: 'Perfect for upcoming creators looking to improve their click-through rate.',
    features: ['3 Premium Thumbnails', 'High Resolution Files', '2 Revisions', '48h Delivery', 'Source Files (PSD)'],
    extraDetails: 'Our Starter bundle is designed to give your upcoming channel the visual boost it needs. You get professionally designed thumbnails that are guaranteed to increase your CTR. We analyze your niche and competitors to create thumbnails that stand out.',
    process: [
      'Fill out the form below or contact us on WhatsApp',
      'We discuss your channel vibe and goals',
      'You provide the video context or raw images',
      'We deliver within 48 hours',
      'Up to 2 revisions to get it absolutely perfect'
    ]
  },
  'professional': {
    name: 'Professional',
    price: '₹1,599',
    desc: 'The best value for growing channels that need consistent quality.',
    features: ['10 Premium Thumbnails', 'Social Media Banner', 'Unlimited Revisions', '24h Delivery', 'A/B Testing Support', 'Dedicated Designer'],
    extraDetails: 'Scale your channel with our Professional bundle. You get a dedicated designer who understands your brand. With unlimited revisions and A/B testing support, we ensure your videos reach their maximum potential. We also design your channel banner for a cohesive look.',
    process: [
      'Detailed onboarding about your brand identity',
      'Direct line of communication with your dedicated designer',
      'Submit requests at your own pace',
      '24h turnaround for each thumbnail',
      'A/B testing versions provided for top-tier videos'
    ]
  },
  'agency-elite': {
    name: 'Agency Elite',
    price: '₹4,999',
    desc: 'For brands and large production teams that need a complete creative partner.',
    features: ['Unlimited Monthly Designs', 'Thumbnail Strategy', 'Reels & Shorts Editing', 'Full Brand Identity', 'Priority Support', 'Video Concept Consult'],
    extraDetails: 'A full-service creative partnership. Beyond just thumbnails, we help you strategize your content, edit your shorts, and manage your visual identity. This is for serious players who want to dominate their niche.',
    process: [
      'Deep-dive consultation call to align on long-term strategy',
      'Priority queue jumping (same-day delivery possible)',
      'Unlimited design requests',
      'Weekly check-ins and performance reviews',
      'Short-form video editing workflows established'
    ]
  }
};

export default function PlanDetails() {
  const { planId } = useParams<{ planId: string }>();
  const plan = planId ? plansData[planId as keyof typeof plansData] : null;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    url: '',
    details: ''
  });

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 text-center px-6">
        <div>
          <h1 className="text-4xl font-black mb-4">Plan Not Found</h1>
          <Link to="/" className="text-brand-blue hover:text-white transition-colors underline">Go back home</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I want to join the ${plan.name} plan.%0A%0AName: ${formData.name}%0AEmail: ${formData.email}%0AChannel: ${formData.url}%0ADetails: ${formData.details}`;
    window.open(`https://wa.me/918552813658?text=${message}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto min-h-screen">
      <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Plan Info */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6">
            <Star className="w-4 h-4 text-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">Plan Overview</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6">{plan.name}</h1>
          <div className="flex items-baseline gap-2 mb-8 border-b border-white/10 pb-8">
            <span className="text-6xl font-black text-white">{plan.price}</span>
            <span className="text-white/40 text-xl">/ {plan.name === 'Agency Elite' ? 'month' : 'bundle'}</span>
          </div>
          
          <p className="text-xl text-white/80 leading-relaxed mb-8">
            {plan.extraDetails}
          </p>

          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6">What's included</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {plan.features.map(f => (
                <div key={f} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-brand-blue/20 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-brand-blue" />
                  </div>
                  <span className="text-white/70">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">How it works</h3>
            <div className="space-y-6">
              {plan.process.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full border border-white/20 flex flex-col items-center justify-center shrink-0 font-bold text-sm text-brand-blue">
                    {idx + 1}
                  </div>
                  <p className="text-white/70 leading-relaxed pt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Join Form */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.2 }}
        >
          <div className="glass p-10 rounded-[2.5rem] sticky top-32">
            <h3 className="text-3xl font-black mb-2">Join {plan.name}</h3>
            <p className="text-white/50 mb-8">Fill out the details below to get started instantly via WhatsApp.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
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
                <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">Channel URL</label>
                <input
                  type="text"
                  value={formData.url}
                  onChange={(e) => setFormData({...formData, url: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors"
                  placeholder="youtube.com/@channel"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-white/30 ml-2">Any specific requirements?</label>
                <textarea
                  rows={4}
                  required
                  value={formData.details}
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-blue outline-none transition-colors resize-none"
                  placeholder="Tell us about your brand..."
                />
              </div>

              <button className="w-full py-5 bg-white text-black font-black rounded-2xl hover:bg-brand-blue hover:text-white transition-all transform active:scale-95 flex items-center justify-center gap-3 mt-4">
                Proceed to Join
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
