import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20 w-full">
      {/* Blur backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />
      
      {/* Main footer content */}
      <div className="relative z-10 w-full">
        <div className="w-full px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            
            {/* Company Info */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Exzlr</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Where Innovation Meets Excellence. Building the future of technology with cutting-edge solutions.
              </p>
              <div className="flex items-center gap-3">
                <Link 
                  href="https://www.instagram.com/exzlr/?hl=en" 
                  className="p-2 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-110" 
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5 text-neutral-300 hover:text-white" />
                </Link>
              </div>
            </div>

            {/* Products */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Products</h3>
              <div className="space-y-3">
                <Link href="/products" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  All Products
                </Link>
                <Link href="/products/carbongreen" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  CarbonGreen
                </Link>
                <Link href="/products/clientshelf" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  ClientShelf
                </Link>
                <Link href="/products/codetowave" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  CodeToWave
                </Link>
                <Link href="/products/complianceflow" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  ComplianceFlow
                </Link>
                <Link href="/products/cymatrix" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  CyMatrix
                </Link>
              </div>
            </div>

            {/* More Products */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Solutions</h3>
              <div className="space-y-3">
                <Link href="/products/leadflow" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  LeadFlow
                </Link>
                <Link href="/products/mindgarden" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  MindGarden
                </Link>
                <Link href="/products/onboardly" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  Onboardly
                </Link>
                <Link href="/products/streamline" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  Streamline
                </Link>
              </div>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Company</h3>
              <div className="space-y-3">
                <Link href="/about" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  About Us
                </Link>
                <Link href="/contact" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  Contact
                </Link>
                <Link href="/faq" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  FAQ
                </Link>
                <Link href="/billing" className="block text-sm text-neutral-400 hover:text-white transition-colors">
                  Billing
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="pt-4 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center">
              <p className="text-sm text-neutral-400">© 2025 EXZLR. All rights reserved.</p>
              <div className="flex items-center gap-6 text-sm text-neutral-400">
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
