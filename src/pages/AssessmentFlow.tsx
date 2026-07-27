import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Helmet } from "react-helmet-async";
import { MagneticButton } from "../components/MagneticButton";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  service: z.string().min(1, "Please select a service"),
  isBusinessOwner: z.string().min(1, "Please select an option"),
  revenue: z.string().optional(),
  state: z.string().min(2, "State is required"),
});

type FormData = z.infer<typeof formSchema>;

export const AssessmentFlow = () => {
  const [step, setStep] = useState(1);
  
  const { register, handleSubmit, formState: { errors, isValid }, watch } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange"
  });

  const isBusinessOwner = watch("isBusinessOwner");

  const onSubmit = (data: FormData) => {
    console.log(data);
    setStep(2);
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20 flex flex-col items-center justify-center">
      <Helmet>
        <title>Assessment | Your Credit Guy LLC</title>
      </Helmet>

      <div className="w-full max-w-2xl px-6">
        {/* Logo */}
        <div className="flex justify-center mb-12">
          <a href="/" className="flex items-center gap-2">
            <img src={publicAssetUrl("logo.png")} alt="Your Credit Guy" className="h-14 w-auto" />
          </a>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 flex justify-between items-center relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0" />
          <motion.div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-blue rounded-full z-0"
            initial={{ width: "0%" }}
            animate={{ width: `${((step - 1) / 3) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
          
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm z-10 transition-colors duration-500 ${
                step >= i ? "bg-brand-blue text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              {i}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 overflow-hidden relative">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-display font-bold text-brand-black mb-4">Complete Your Assessment</h2>
                  <p className="text-gray-600">Tell us a bit about yourself so we can tailor the best strategy for your goals.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input {...register("firstName")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50" />
                      {errors.firstName && <span className="text-red-500 text-xs mt-1">{errors.firstName.message}</span>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input {...register("lastName")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50" />
                      {errors.lastName && <span className="text-red-500 text-xs mt-1">{errors.lastName.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" {...register("email")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50" />
                      {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input type="tel" {...register("phone")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50" />
                      {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">What are you looking for?</label>
                    <select {...register("service")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50">
                      <option value="">Select an option</option>
                      <option value="Personal Credit">Personal Credit</option>
                      <option value="Business Credit">Business Credit</option>
                      <option value="Funding">Funding</option>
                      <option value="Multiple Services">Multiple Services</option>
                    </select>
                    {errors.service && <span className="text-red-500 text-xs mt-1">{errors.service.message}</span>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Are you a Business Owner?</label>
                      <select {...register("isBusinessOwner")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50">
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                      {errors.isBusinessOwner && <span className="text-red-500 text-xs mt-1">{errors.isBusinessOwner.message}</span>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                      <input {...register("state")} placeholder="e.g. NY" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50" />
                      {errors.state && <span className="text-red-500 text-xs mt-1">{errors.state.message}</span>}
                    </div>
                  </div>

                  {isBusinessOwner === "Yes" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Revenue (Optional)</label>
                      <select {...register("revenue")} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all bg-gray-50">
                        <option value="">Select range</option>
                        <option value="< $10k">Less than $10,000</option>
                        <option value="$10k - $50k">$10,000 - $50,000</option>
                        <option value="$50k - $100k">$50,000 - $100,000</option>
                        <option value="> $100k">More than $100,000</option>
                      </select>
                    </motion.div>
                  )}

                  <div className="pt-6">
                    <MagneticButton variant="primary" type="submit" className="w-full py-4 text-lg">
                      Continue to Next Step
                    </MagneticButton>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="text-center py-8"
              >
                <h2 className="text-4xl font-display font-bold text-brand-black mb-6">Great! Your First Step Is Your Credit Snapshot</h2>
                <p className="text-lg text-gray-600 mb-12 max-w-md mx-auto">
                  To create the best strategy for you, we first need an accurate view of your current credit profile. Click below to securely complete your credit review with MyScoreIQ.
                </p>
                <div className="bg-blue-50 rounded-2xl p-8 mb-12 border border-blue-100">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Experian_logo.svg/1280px-Experian_logo.svg.png" alt="MyScoreIQ" className="h-8 mx-auto mb-4 opacity-50 grayscale" />
                  <p className="text-sm text-brand-blue font-medium">Secure & Encrypted. No impact on your score.</p>
                </div>
                <div className="flex flex-col gap-4">
                  <MagneticButton variant="primary" onClick={nextStep} className="w-full py-4 text-lg">
                    Check My Credit
                  </MagneticButton>
                  <button onClick={() => setStep(3)} className="text-sm text-gray-400 hover:text-gray-600 underline">I already have my report</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="text-center py-8"
              >
                <h2 className="text-4xl font-display font-bold text-brand-black mb-6">Let's Measure Your Fundability</h2>
                <p className="text-lg text-gray-600 mb-12 max-w-md mx-auto">
                  Complete your ScoreMachine assessment so we can better understand your business and identify the funding options that may fit your situation.
                </p>
                <div className="bg-green-50 rounded-2xl p-8 mb-12 border border-green-100">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-brand-green font-bold text-2xl">SM</div>
                  <p className="text-sm text-brand-green font-medium">Discover your funding potential in 60 seconds.</p>
                </div>
                <div className="flex flex-col gap-4">
                  <MagneticButton variant="primary" onClick={nextStep} className="w-full py-4 text-lg bg-brand-green hover:shadow-[0_0_20px_rgba(20,200,113,0.4)]">
                    Complete Fundability Assessment
                  </MagneticButton>
                  <button onClick={() => setStep(4)} className="text-sm text-gray-400 hover:text-gray-600 underline">Skip for now</button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="text-center py-8"
              >
                <h2 className="text-4xl font-display font-bold text-brand-black mb-6">You're Almost Done</h2>
                <p className="text-lg text-gray-600 mb-12 max-w-md mx-auto">
                  Choose a convenient time to speak with Kenneth Jackson. During your consultation, we'll review your assessment results, discuss your goals, and recommend the best next steps.
                </p>
                
                {/* Fake Calendly Embed for Demo */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-inner min-h-[400px] flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center mb-6">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Strategy Consultation</h3>
                  <p className="text-gray-500 mb-8">45 mins • Video Call</p>
                  <MagneticButton variant="primary" onClick={() => window.location.href = '/'} className="px-8 py-3">
                    Return to Homepage
                  </MagneticButton>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
