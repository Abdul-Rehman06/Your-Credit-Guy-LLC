import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { ScrollReveal } from "../ScrollReveal";
import { Star, Quote } from "lucide-react";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export const SuccessStoriesSection = () => {
  const testimonials = [
    {
      text: "My credit score increased over 120 points. Kenneth's roadmap was clear and the results speak for themselves. The best decision I've made for my financial future.",
      author: "Michael R.",
      role: "Small Business Owner",
      platform: "Google Review",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      text: "We secured funding after following Kenneth's recommendations. The process was straightforward, professional, and entirely transparent from day one.",
      author: "Sarah T.",
      role: "Startup Founder",
      platform: "Trustpilot",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
      text: "The entire process was simple and transparent. I finally feel in control of my financial future thanks to Your Credit Guy.",
      author: "David L.",
      role: "Real Estate Investor",
      platform: "Google Review",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-32 bg-gray-50 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue/5 rounded-l-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block">Success Stories</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-brand-black mb-6">
            Don't just take our word for it.
          </h2>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <ScrollReveal scale>
            <Swiper
              modules={[Pagination, Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              className="rounded-3xl shadow-2xl bg-white border border-gray-100"
            >
              {testimonials.map((t, i) => (
                <SwiperSlide key={i}>
                  <div className="p-12 md:p-16 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 text-center md:text-left">
                      <Quote className="w-12 h-12 text-brand-blue/20 mb-6 mx-auto md:mx-0" />
                      <div className="flex text-amber-400 mb-6 justify-center md:justify-start">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-6 h-6 fill-current" />
                        ))}
                      </div>
                      <p className="text-2xl md:text-3xl font-display font-medium text-brand-black mb-10 leading-relaxed text-balance">
                        "{t.text}"
                      </p>
                      
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-gray-100">
                        <div className="flex items-center gap-4">
                          <img src={t.image} alt={t.author} className="w-14 h-14 rounded-full object-cover shadow-md" />
                          <div className="text-left">
                            <div className="font-bold text-brand-black text-lg">{t.author}</div>
                            <div className="text-sm text-gray-500 font-medium">{t.role}</div>
                          </div>
                        </div>
                        <div className="bg-gray-50 px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          Verified {t.platform}
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};