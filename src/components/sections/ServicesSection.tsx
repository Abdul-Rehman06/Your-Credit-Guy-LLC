import { ScrollReveal } from "../ScrollReveal";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

export const ServicesSection = () => {
  const services = [
    {
      title: "Personal Credit Repair",
      description: "Improve your credit profile by addressing reporting inaccuracies, developing better credit habits, and creating a plan for long-term financial health.",
      color: "bg-blue-50 text-brand-blue",
      hoverBg: "bg-brand-blue",
      link: "/services/personal-credit-repair"
    },
    {
      title: "Business Credit Building",
      description: "Separate your business from your personal credit and build a stronger financial foundation for your company.",
      color: "bg-green-50 text-brand-green",
      hoverBg: "bg-brand-green",
      link: "/services/business-credit"
    },
    {
      title: "Business Funding",
      description: "Access funding solutions designed to support growth, equipment purchases, expansion, payroll, inventory, and more.",
      color: "bg-gray-100 text-brand-black",
      hoverBg: "bg-brand-black",
      link: "/services/business-funding"
    },
    {
      title: "Credit Education",
      description: "Learn how credit works and make smarter financial decisions with ongoing guidance and resources.",
      color: "bg-blue-50 text-brand-blue",
      hoverBg: "bg-brand-blue",
      link: "/services/credit-education"
    },
    {
      title: "Funding Strategy",
      description: "Receive personalized recommendations based on your financial goals and business profile.",
      color: "bg-gray-100 text-brand-black",
      hoverBg: "bg-brand-black",
      link: "/services/funding-strategy"
    },
    {
      title: "Business Optimization",
      description: "Strengthen your business foundation to improve your chances of qualifying for financing.",
      color: "bg-green-50 text-brand-green",
      hoverBg: "bg-brand-green",
      link: "/services/business-optimization"
    }
  ];

  return (
    <section id="services" className="py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <ScrollReveal className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Our Services</span>
            <h2 className="text-5xl font-display font-bold text-brand-black">
              Comprehensive Solutions for Your Financial Growth
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <Link to={service.link} className="block h-full">
                <div className="group bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(10,77,255,0.2)] hover:-translate-y-2 hover:rotate-1 transition-all duration-500 h-full flex flex-col relative overflow-hidden cursor-pointer">
                  <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-0", service.hoverBg)} />
                  
                  <h3 className="relative z-10 text-2xl font-bold font-display mb-4 text-brand-black transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="relative z-10 text-gray-600 leading-relaxed mb-8 flex-1 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  <div className={cn(
                    "relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                    service.color,
                    "group-hover:bg-brand-blue group-hover:text-white group-hover:scale-110"
                  )}>
                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 group-hover:translate-x-1 transition-all duration-500" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};