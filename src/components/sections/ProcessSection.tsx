import { ScrollReveal } from "../ScrollReveal";
import { Check } from "lucide-react";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

export const ProcessSection = () => {
  const checklist = [
    "Personalized strategy",
    "No cookie-cutter approach",
    "Education first",
    "Long-term planning",
    "Ongoing support",
    "Funding readiness",
  ];

  return (
    <section className="py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <ScrollReveal direction="right" className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-brand-blue/5 rounded-3xl transform -rotate-3 scale-105" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square">
              <img 
                src={publicAssetUrl("why-choose-us.png")} 
                alt="Our Process in Action" 
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" className="order-1 lg:order-2">
            <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">The Difference</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 text-brand-black leading-tight">
              Why Our Process Works
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              We don't believe in quick fixes that don't last. Our approach is built on sustainable strategies that position you for long-term success.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {checklist.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-green/20 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-brand-green" />
                  </div>
                  <span className="font-bold text-brand-black text-lg">{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
