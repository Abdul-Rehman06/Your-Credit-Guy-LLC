import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "../ScrollReveal";
import { Plus, Minus } from "lucide-react";
import { cn } from "../../lib/utils";

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How long does credit repair take?",
      a: "The timeline varies based on your unique credit profile and the complexity of the issues. Some clients see initial improvements within 30-45 days, while a comprehensive rebuild may take 3-6 months. We focus on sustainable, long-term results rather than temporary quick fixes."
    },
    {
      q: "Can I build business credit without using my SSN?",
      a: "Yes. We specialize in helping you establish a strong business credit profile tied strictly to your EIN. This separates your personal assets from your business liabilities and opens up larger funding opportunities."
    },
    {
      q: "Will checking my credit hurt my score?",
      a: "No. The credit review we perform during your initial assessment uses a 'soft pull', which does not impact your credit score in any way."
    },
    {
      q: "What funding options are available?",
      a: "We facilitate access to a wide range of capital including business lines of credit, term loans, SBA loans, equipment financing, and revenue-based advances. The right option depends on your business's current fundability."
    },
    {
      q: "Do you guarantee results?",
      a: "While no legitimate company can legally guarantee specific score increases, we do guarantee that we will deploy proven, legally compliant strategies to challenge inaccuracies and optimize your credit profile to the fullest extent possible."
    },
    {
      q: "How do consultations work?",
      a: "After you complete your free assessment and fundability review, you'll schedule a 1-on-1 strategy call with our team. We'll review your reports together, identify the exact roadblocks, and present a customized action plan."
    }
  ];

  return (
    <section id="faq" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Common Questions</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-black mb-6">
            Frequently Asked Questions
          </h2>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <div className="border-b border-gray-200">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className={cn(
                    "text-xl font-bold font-display transition-colors",
                    openIndex === index ? "text-brand-blue" : "text-brand-black group-hover:text-brand-blue"
                  )}>
                    {faq.q}
                  </span>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
                    openIndex === index ? "bg-brand-blue text-white" : "bg-gray-100 text-brand-black group-hover:bg-blue-50 group-hover:text-brand-blue"
                  )}>
                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-gray-600 leading-relaxed text-lg">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};