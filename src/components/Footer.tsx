import { Link } from "react-router-dom";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-20 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src={publicAssetUrl("logo.png")} alt="Your Credit Guy" className="h-14 w-auto" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Helping individuals and business owners strengthen their financial future through education, credit improvement, and funding guidance.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services/personal-credit-repair" className="text-gray-400 hover:text-white transition-colors text-sm">Personal Credit Repair</Link></li>
              <li><Link to="/services/business-credit" className="text-gray-400 hover:text-white transition-colors text-sm">Business Credit Building</Link></li>
              <li><Link to="/services/business-funding" className="text-gray-400 hover:text-white transition-colors text-sm">Business Funding</Link></li>
              <li><Link to="/services/credit-education" className="text-gray-400 hover:text-white transition-colors text-sm">Credit Education</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 text-lg">Resources</h4>
            <ul className="space-y-4">
              <li><Link to="/assessment" className="text-gray-400 hover:text-white transition-colors text-sm">Free Assessment</Link></li>
              <li><Link to="/testimonials" className="text-gray-400 hover:text-white transition-colors text-sm">Success Stories</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm"><a href="mailto:hello@yourcreditguy.com" className="hover:text-white transition-colors">hello@yourcreditguy.com</a></li>
              <li className="text-gray-400 text-sm"><a href="tel:8001234567" className="hover:text-white transition-colors">(800) 123-4567</a></li>
              <li className="text-gray-400 text-sm">123 Financial Way<br/>Suite 100<br/>New York, NY 10001</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Your Credit Guy LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
