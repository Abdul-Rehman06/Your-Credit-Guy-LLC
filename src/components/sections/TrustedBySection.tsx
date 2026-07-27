import { motion } from "framer-motion";
import { Star } from "lucide-react";

export const TrustedBySection = () => {
  const logos = [
    "BBB", "Experian", "Equifax", "TransUnion", "Trustpilot", "Google Reviews"
  ];

  return (
    <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
          </div>
          <span className="font-bold text-brand-black text-lg">4.9/5 Rating</span>
        </div>
        <div className="text-gray-500 font-medium">
          Trusted by <span className="font-bold text-brand-black">10,000+</span> Clients Nationwide
        </div>
      </div>

      <div className="flex overflow-hidden mask-edges py-4">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex gap-20 items-center whitespace-nowrap"
        >
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <div key={i} className="text-2xl font-display font-bold text-gray-300 hover:text-brand-blue transition-colors duration-300">
              {logo}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};