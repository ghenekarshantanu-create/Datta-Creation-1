import { motion } from 'motion/react';
import { MessageCircle, PhoneCall } from 'lucide-react';

export default function ConnectCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-white/[0.02] border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-6"
        >
          Connect <span className="text-gradient">With Us</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
          className="text-white/60 mb-10 text-lg max-w-2xl mx-auto"
        >
          Ready to elevate your brand's visuals? Get in touch directly for immediate assistance or custom requests.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           viewport={{ once: true }}
           className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <a
            href="https://wa.me/918552813658"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 bg-[#25D366] text-black font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-[#1ebd5a] transition-all hover:scale-105"
            style={{ boxShadow: '0 0 20px rgba(37, 211, 102, 0.3)' }}
          >
            <MessageCircle className="w-5 h-5" />
            Chat with Us
          </a>
          
          <a
            href="tel:+918552813658"
            className="px-8 py-4 bg-brand-blue text-black font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-sky-400 transition-all glow-blue hover:scale-105"
          >
            <PhoneCall className="w-5 h-5" />
            Call with Us
          </a>
        </motion.div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/10 blur-[120px] -z-10 rounded-full" />
    </section>
  );
}
