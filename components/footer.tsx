import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, TrendingUp } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image src="/namforex-logo.png" alt="NAMFOREX Logo" width={150} height={50} className="h-10 w-auto" />
            <p className="text-slate-400 text-sm leading-relaxed">
              Professional forex and crypto trading mentorship platform. Transform your trading journey with our proven
              strategies and expert guidance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-green-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-green-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-green-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-green-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
                  Mentorship Programs
                </Link>
              </li>
              <li>
                <Link href="/signals" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
                  Trading Signals
                </Link>
              </li>
              <li>
                <Link
                  href="/crypto-withdrawal"
                  className="text-slate-400 hover:text-green-400 transition-colors text-sm"
                >
                  Crypto Withdrawals
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-slate-400 text-sm flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-400" />
                  Personal Mentorship
                </span>
              </li>
              <li>
                <span className="text-slate-400 text-sm flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-400" />
                  Live Trading Signals
                </span>
              </li>
              <li>
                <span className="text-slate-400 text-sm flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-400" />
                  Crypto Withdrawals
                </span>
              </li>
              <li>
                <span className="text-slate-400 text-sm flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-400" />
                  Risk Management
                </span>
              </li>
              <li>
                <span className="text-slate-400 text-sm flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-400" />
                  Portfolio Analysis
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm">support@namforex.com</p>
                  <p className="text-slate-400 text-sm">info@namforex.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm">+ (264) 81 247 4144         </p>
                  <p className="text-slate-400 text-sm">+ (264) 81 247 4144  </p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm">123 Trading Street</p>
                  <p className="text-slate-400 text-sm">Financial District, Rundu  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-white font-semibold mb-2">Stay Updated</h3>
              <p className="text-slate-400 text-sm">
                Subscribe to our newsletter for trading tips and market insights.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-slate-400"
              />
              <button className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <p className="text-slate-400 text-sm mb-4 md:mb-0">© 2025 NAMFOREX. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
              Terms of Service
            </Link>
            <Link href="/disclaimer" className="text-slate-400 hover:text-green-400 transition-colors text-sm">
              Risk Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
