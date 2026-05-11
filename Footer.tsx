import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-brand-purple rounded-xl flex items-center justify-center">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter uppercase">
                Datt Creation
              </span>
            </div>
            <p className="text-white/40 max-w-sm text-sm leading-relaxed mb-8">
              Founded by <motion.span
                initial={{ color: 'rgba(255,255,255,0.4)' }}
                whileInView={{ 
                  color: ['rgba(255,255,255,0.4)', '#00d2ff', '#ffffff', '#00d2ff'],
                  textShadow: ['none', '0 0 20px #00d2ff', '0 0 30px #ffffff', '0 0 10px #00d2ff'] 
                }}
                transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
                viewport={{ once: true }}
                className="font-bold"
              >Shantanu Ghenekar</motion.span>, we are the world's premier creative partner for top-tier creators. We blend data-driven psychology with high-end aesthetic value to deliver results that matter.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-white/30">Connect</h4>
            <div className="space-y-4">
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Instagram</a>
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Twitter</a>
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Dribbble</a>
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Vimeo</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-white/30">Company</h4>
            <div className="space-y-4">
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">About Us</a>
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Legal & Privacy</a>
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Pricing Plans</a>
              <a href="#" className="block text-sm text-white/60 hover:text-brand-blue transition-colors">Careers</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} DATT CREATION BY SHANTANU GHENEKAR. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <span className="text-xs text-white/20 flex items-center gap-2">
              <div className="w-1 h-1 bg-green-500 rounded-full" /> Server OK
            </span>
            <span className="text-xs text-white/20">EST. 2018</span>
          </div>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-96 bg-brand-purple/10 blur-[150px] -z-10" />
    </footer>
  );
}
