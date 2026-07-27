import { ScrollReveal } from "../ScrollReveal";
import { Building2, Truck, Stethoscope, Home, ShoppingCart, Briefcase } from "lucide-react";

export const WhoWeHelpSection = () => {
  const industries = [
    {
      icon: <Building2 className="w-8 h-8 text-brand-blue" />,
      title: "Small Business Owners",
      description: "Secure the working capital needed to cover payroll, purchase inventory, and manage daily operations without relying on personal credit."
    },
    {
      icon: <Truck className="w-8 h-8 text-brand-blue" />,
      title: "Trucking Companies",
      description: "Access specialized financing for new rigs, repairs, and fuel costs to keep your fleet moving and growing."
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-brand-blue" />,
      title: "Healthcare Professionals",
      description: "Get funding for practice acquisitions, medical equipment, and expansion with terms that make sense for medical businesses."
    },
    {
      icon: <Home className="w-8 h-8 text-brand-blue" />,
      title: "Real Estate Investors",
      description: "Leverage business credit to secure funding for fix-and-flips, rental properties, and portfolio expansion."
    },
    {
      icon: <ShoppingCart className="w-8 h-8 text-brand-blue" />,
      title: "E-commerce Businesses",
      description: "Scale your online store with inventory financing, marketing capital, and flexible revenue-based funding."
    },
    {
      icon: <Briefcase className="w-8 h-8 text-brand-blue" />,
      title: "Entrepreneurs & Startups",
      description: "Build a strong financial foundation from day one, separating personal liability from business growth."
    }
  ];

  return (
    <section className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Who We Help</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-brand-black">
            Tailored Solutions for Your Industry
          </h2>
          <p className="text-lg text-gray-600">
            We understand that different businesses have different financial needs. Our strategies are customized for your specific sector.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <div className="group bg-gray-50 hover:bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-white group-hover:bg-blue-50 border border-gray-100 flex items-center justify-center mb-6 transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold font-display mb-3 text-brand-black">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};