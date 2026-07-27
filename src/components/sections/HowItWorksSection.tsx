import { ScrollReveal } from "../ScrollReveal";
import { Link } from "react-router-dom";
import { MagneticButton } from "../MagneticButton";
import { ArrowDown } from "lucide-react";

export const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      title: "Complete Your Free Assessment",
      description: "Fill out the quick form to tell us about your goals. We'll review your situation and point you in the right direction.",
    },
    {
      number: "02",
      title: "Check Your Credit & Fundability",
      description: "You'll be securely directed to MyScoreIQ to review your credit profile and then complete your Score Machine fundability assessment.",
    },
    {
      number: "03",
      title: "Schedule Your Consultation",
      description: "Meet with our team to review your results and build a customized action plan for credit improvement and funding.",
    },
  ];

  return (
    <section id="how-it-works" className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="lg:sticky lg:top-40 h-fit">
            <ScrollReveal direction="right">
              <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Our Process</span>
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-8 text-brand-black leading-tight">
                Your Roadmap <br/>to Financial <br/>Success.
              </h2>
              <p className="text-xl text-gray-600 mb-10 max-w-md">
                We've streamlined our process to make it as simple and transparent as possible.
              </p>
              <Link to="/assessment">
                <MagneticButton variant="primary">
                  Start My Assessment
                </MagneticButton>
              </Link>
            </ScrollReveal>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />

            <div className="space-y-16">
              {steps.map((step, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 0.2}>
                  <div className="relative flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-16 h-16 rounded-full bg-brand-blue text-white flex items-center justify-center font-display font-bold text-xl shrink-0 relative z-10 shadow-lg shadow-blue-500/30">
                      {step.number}
                    </div>
                    <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 flex-1 relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <h3 className="text-2xl font-bold font-display mb-4 text-brand-black group-hover:text-brand-blue transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:flex justify-center my-8 ml-8 w-16 opacity-50">
                      <ArrowDown className="w-6 h-6 text-brand-blue animate-bounce" />
                    </div>
                  )}
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};