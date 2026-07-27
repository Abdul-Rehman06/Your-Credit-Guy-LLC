import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { MagneticButton } from "../MagneticButton";
import { Star, CheckCircle2 } from "lucide-react";
import { useRef } from "react";
import NeuralBackground from "../ui/flow-field-background";

export const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const logos = ["MyScoreIQ", "ScoreMachine", "Experian", "Equifax", "TransUnion", "BBB"];

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden bg-brand-dark">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <NeuralBackground 
          color="#0A4DFF" 
          trailOpacity={0.1} 
          speed={0.8} 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div style={{ y, opacity }} className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm mb-8"
            >
              <div className="flex text-brand-green">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-white/80">Trusted by 10,000+ clients</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.1] tracking-tight mb-8 text-glow"
            >
              Build Better <span className="text-brand-blue">Credit.</span><br />
              Unlock Better <span className="text-brand-green">Funding.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-400 mb-10 leading-relaxed text-balance"
            >
              Whether you're looking to improve your personal credit, establish business credit, or qualify for funding, Your Credit Guy LLC provides the roadmap to help you move forward with confidence.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link to="/assessment">
                <MagneticButton variant="primary" className="py-4 px-8 text-base">
                  Get Started
                </MagneticButton>
              </Link>
              <a href="#services">
                <MagneticButton variant="outline" className="py-4 px-8 text-base">
                  Explore Services
                </MagneticButton>
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-gray-300 font-medium"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green" />
                <span>No Hard Selling</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-blue" />
                <span>Personal Credit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-blue" />
                <span>Business Credit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green" />
                <span>Funding Solutions</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative lg:h-[700px] flex items-center justify-center"
          >
            {/* Glassmorphism Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-blue/20 rounded-full blur-[100px] -z-10 mix-blend-screen" />
            
            {/* Replace with actual image of Kenneth Jackson */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm bg-white/5">
              <img 
                src="\public\Kenneth.png" 
                alt="Kenneth Jackson" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl">
                  <p className="text-white font-medium text-sm">"I'm here to build your roadmap to financial success."</p>
                  <p className="text-brand-blue text-xs mt-1 font-bold tracking-wide uppercase">Kenneth Jackson, CEO</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Removed Scrolling Logos from here to move to TrustedBySection */}
    </section>
  );
};