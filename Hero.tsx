import { motion } from 'motion/react';
import { ChevronRight, Play, PenTool, Layers, MousePointer2, Crop } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        
        {/* Subtle Editing Graphics */}
        <motion.div
           animate={{ y: [0, -30, 0], rotate: [0, 15, -15, 0] }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="absolute top-32 right-[20%] text-white/[0.03]"
        >
          <PenTool size={160} strokeWidth={1} />
        </motion.div>
        
        <motion.div
           animate={{ y: [0, 40, 0], x: [0, 20, 0], rotate: [0, -20, 0] }}
           transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 2 }}
           className="absolute bottom-40 left-[15%] text-white/[0.03]"
        >
           <Layers size={200} strokeWidth={1} />
        </motion.div>

        <motion.div
           animate={{ y: [0, -20, 0], x: [0, -30, 0], rotate: [0, 45, 0] }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 5 }}
           className="absolute top-1/2 right-[5%] text-white/[0.03]"
        >
           <Crop size={140} strokeWidth={1} />
        </motion.div>
        
        <motion.div
           animate={{ y: [0, 50, 0], rotate: [0, -10, 10, 0] }}
           transition={{ duration: 22, repeat: Infinity, ease: "linear", delay: 1 }}
           className="absolute top-1/4 left-[35%] text-white/[0.03]"
        >
           <MousePointer2 size={100} strokeWidth={1} />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
            >
              <div className="w-2 h-2 bg-brand-blue rounded-full animate-ping" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Creative Studio by <motion.span
                  initial={{ color: '#00d2ff' }}
                  whileInView={{ 
                    color: ['#00d2ff', '#ffffff', '#00d2ff'],
                    textShadow: ['none', '0 0 20px #00d2ff', '0 0 30px #ffffff', '0 0 10px #00d2ff'] 
                  }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                  viewport={{ once: true }}
                >Shantanu Ghenekar</motion.span>
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
              High-CTR <br />
              <span className="text-gradient">Thumbnails</span> <br />
              That Explode Views
            </h1>

            <p className="text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
              Premium Thumbnail & Graphic Design Services for YouTubers, Brands & Creators. 
              We don't just design visuals; we engineer clicks.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="/#portfolio" className="px-8 py-4 bg-white text-black font-black rounded-2xl flex items-center gap-2 hover:bg-brand-blue hover:text-white transition-all transform hover:scale-105 active:scale-95 glow-blue group">
                View Portfolio
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="https://wa.me/918552813658?text=Hi,%20I'd%20like%20to%20hire%20your%20team!" target="_blank" rel="noreferrer" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-black rounded-2xl flex items-center gap-2 hover:bg-white/10 transition-all">
                Hire Our Team
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/face${i}/64/64`}
                    alt="Client"
                    className="w-10 h-10 rounded-full border-2 border-black"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold">Trusted by 500+ Creators</p>
                <div className="flex items-center gap-1 text-yellow-500">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            <div className="relative z-10 glass rounded-[2.5rem] p-4 overflow-hidden glow-purple">
              <img
                src="https://picsum.photos/seed/setup/1200/800"
                alt="Creative Workspace"
                className="w-full h-full object-cover rounded-[2rem]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button className="absolute inset-0 m-auto w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <Play className="w-8 h-8 fill-white" />
              </button>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-10 -right-10 glass px-6 py-4 rounded-2xl z-20 shadow-2xl"
            >
              <p className="text-brand-blue font-black text-2xl">+42%</p>
              <p className="text-[10px] text-white/50 uppercase font-bold">Avg. CTR Boost</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 1 }}
              className="absolute -bottom-8 -left-8 glass px-6 py-4 rounded-2xl z-20 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <div>
                  <p className="text-sm font-bold">Live Consultation</p>
                  <p className="text-[10px] text-white/50">3 slots available</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
