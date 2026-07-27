import { ScrollReveal } from "../ScrollReveal";
import { MagneticButton } from "../MagneticButton";
import { Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

export const FreeResourceSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Guide sent to your email!");
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <ScrollReveal scale>
          <div className="bg-white rounded-[3rem] p-12 lg:p-20 shadow-xl border border-gray-100 max-w-5xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Free Resource</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-black mb-6 leading-tight">
                  Get Your FREE Credit Readiness Guide
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Download our free guide and learn the first steps toward improving your credit and preparing for funding.
                </p>
                
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address" 
                    className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50"
                    required
                  />
                  <MagneticButton variant="primary" type="submit" className="py-4 px-8 shrink-0">
                    <span className="flex items-center gap-2">
                      <Download className="w-4 h-4" /> Download Now
                    </span>
                  </MagneticButton>
                </form>
              </div>
              
              <div className="flex justify-center lg:justify-end">
                <div className="w-full max-w-sm aspect-[3/4] bg-gradient-to-br from-brand-blue to-blue-900 rounded-3xl shadow-2xl p-8 flex flex-col justify-between transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="w-16 h-16 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center p-3">
                    <img src={publicAssetUrl("logo.png")} alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div className="text-white/60 font-bold uppercase tracking-widest text-xs mb-2">Exclusive Guide</div>
                    <h3 className="text-white font-display font-bold text-3xl leading-tight">The Credit<br/>Readiness<br/>Blueprint</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
