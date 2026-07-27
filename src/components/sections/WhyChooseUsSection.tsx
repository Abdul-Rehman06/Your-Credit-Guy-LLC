import { ScrollReveal } from "../ScrollReveal";
import { TiltCard } from "../TiltCard";
import { Shield, TrendingUp, Building2 } from "lucide-react";

export const WhyChooseUsSection = () => {
  const cards = [
    {
      icon: <Shield className="w-8 h-8 text-brand-blue" />,
      title: "Personal Credit",
      description: "Improve your credit profile with strategies designed to help you qualify for better financial opportunities.",
    },
    {
      icon: <Building2 className="w-8 h-8 text-brand-green" />,
      title: "Business Credit",
      description: "Establish business credit that works independently from your personal credit and protects your personal assets.",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-brand-blue" />,
      title: "Funding Solutions",
      description: "Connect with funding options that fit your business goals and accelerate your company's growth.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-brand-black">
            Helping You Build Credit and Access Capital With Confidence
          </h2>
          <p className="text-lg text-gray-600">
            We provide the expertise and tools necessary to navigate the complex world of personal and business finance.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <ScrollReveal key={index} delay={index * 0.2} scale>
              <TiltCard className="h-full flex flex-col items-start text-left group">
                <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold font-display mb-4 text-brand-black">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};