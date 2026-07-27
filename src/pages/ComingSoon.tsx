import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { MagneticButton } from "../components/MagneticButton";

export const ComingSoon = () => {
  const location = useLocation();
  // Extract a readable title from the URL path, fallback to "Page"
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const rawPathName = pathSegments.length > 0 ? pathSegments[pathSegments.length - 1] : 'Page';
  const pathName = rawPathName.replace(/-/g, ' ');
  const title = pathName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <>
      <Helmet>
        <title>{title} | Coming Soon | Your Credit Guy LLC</title>
      </Helmet>
      
      <Navbar />
      
      <main className="w-full min-h-screen flex flex-col justify-center relative bg-brand-dark overflow-hidden pt-20">
        {/* Dynamic Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/10 to-brand-dark z-0" />
          
          <motion.div 
            animate={{ 
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full opacity-30 bg-brand-blue blur-[120px]"
          />
          <motion.div 
            animate={{ 
              x: [0, -30, 0],
              y: [0, 30, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[20%] right-[20%] w-[30vw] h-[30vw] rounded-full opacity-20 bg-brand-green blur-[100px]"
          />
          
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-brand-green text-sm mb-8 font-bold tracking-widest uppercase shadow-lg backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
              Work in Progress
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              {title} <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-400">
                Coming Soon
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              We're currently crafting this page to provide you with the best possible experience and resources. Please check back later.
            </p>
            
            <Link to="/">
              <MagneticButton variant="primary" className="py-4 px-8 text-lg font-bold shadow-[0_0_30px_rgba(10,77,255,0.4)]">
                Return to Homepage
              </MagneticButton>
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};