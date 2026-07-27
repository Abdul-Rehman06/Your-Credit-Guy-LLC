import { ScrollReveal } from "../ScrollReveal";
import { Link } from "react-router-dom";
import { MagneticButton } from "../MagneticButton";
import { motion } from "framer-motion";

export const FinalCTASection = () => {
  return (
    <section className="relative py-40 overflow-hidden bg-brand-dark">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/20 to-brand-dark z-0" />
        
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[50vw] h-[50vw] rounded-full opacity-40 bg-brand-blue blur-[100px]"
        />
        <motion.div 
          animate={{ 
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full opacity-20 bg-brand-green blur-[120px]"
        />
        
        {/* Animated geometric shapes */}
        <motion.div
          animate={{
            rotate: 360,
            y: [0, 20, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-[20%] w-32 h-32 border border-white/10 rounded-xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            x: [0, 30, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[30%] right-[20%] w-48 h-48 border border-white/5 rounded-full"
        />
        
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal scale className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-8 leading-[1.1] tracking-tight text-glow">
            Ready to Take Control <br/>of Your Financial Future?
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16">
            <Link to="/assessment">
              <MagneticButton variant="primary" className="w-full sm:w-auto py-5 px-10 text-lg font-bold shadow-[0_0_30px_rgba(10,77,255,0.6)]">
                Get Started
              </MagneticButton>
            </Link>
            <Link to="/assessment">
              <MagneticButton variant="outline" className="w-full sm:w-auto py-5 px-10 text-lg font-bold border-white/30 hover:bg-white/10 text-white">
                Schedule Consultation
              </MagneticButton>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};