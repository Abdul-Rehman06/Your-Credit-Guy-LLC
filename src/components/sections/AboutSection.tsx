import { ScrollReveal } from "../ScrollReveal";
import { MagneticButton } from "../MagneticButton";

import { Link } from "react-router-dom";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

export const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <ScrollReveal direction="right" className="relative">
            <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src={publicAssetUrl("Kenneth.png")} 
                alt="Kenneth Jackson" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl max-w-[240px] hidden md:block border border-gray-100">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green font-bold text-xl">
                  ✓
                </div>
                <div>
                  <div className="font-bold text-brand-black">Certified</div>
                  <div className="text-sm text-gray-500">Expert</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Founder & CEO</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 text-brand-black leading-tight">
              Meet Kenneth Jackson
            </h2>
            <div className="space-y-6 text-lg text-gray-600 mb-10">
              <p>
                At Your Credit Guy LLC, Kenneth Jackson is dedicated to helping individuals and business owners strengthen their financial future through education, credit improvement, and funding guidance.
              </p>
              <p>
                With over <strong className="text-brand-black">15 years of experience</strong> helping clients, his mission is simple: provide honest advice, practical solutions, and a clear path toward achieving financial goals.
              </p>
              <p>
                Whether you're rebuilding personal credit or preparing your business for funding, Kenneth works with clients every step of the way to create customized strategies that produce long-term results.
              </p>
            </div>
            
            <div className="flex items-center gap-8">
              <Link to="/about">
                <MagneticButton variant="primary">
                  Meet Kenneth
                </MagneticButton>
              </Link>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-brand-black signature-font" style={{ fontFamily: "'Brush Script MT', cursive" }}>Kenneth Jackson</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">CEO & Founder</span>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
