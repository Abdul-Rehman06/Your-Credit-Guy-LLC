import { ScrollReveal } from "../ScrollReveal";
import { AnimatedCounter } from "../AnimatedCounter";

export const StatsSection = () => {
  const stats = [
    { end: 15, suffix: "+", label: "Years Combined Experience" },
    { end: 10000, suffix: "+", label: "Clients Assisted" },
    { prefix: "$", end: 100, suffix: "M+", label: "Funding Opportunities Facilitated" },
    { end: 98, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-24 bg-brand-blue relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.1} scale>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-display font-bold text-white mb-4">
                  <AnimatedCounter end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-blue-100 font-medium text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};