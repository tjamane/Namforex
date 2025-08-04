"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, TrendingUp, Users, Signal, Wallet, Phone, LogIn } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", icon: TrendingUp },
    { href: "/mentorship", label: "Mentorship", icon: Users },
    { href: "/signals", label: "Signals", icon: Signal },
    { href: "/crypto-withdrawal", label: "Crypto Withdrawal", icon: Wallet },
    { href: "/contact", label: "Contact", icon: Phone },
  ]

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo - Desktop: h-12 (50% larger than original h-8) */}
            <Link href="/" className="flex items-center space-x-2">
              {/* Calculated width for 3:1 aspect ratio (180/60 = 3) with height 48px (h-12) */}
              <Image src="/namforex-logo.png" alt="NAMFOREX Logo" width={144} height={48} className="object-contain" />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-slate-300 hover:text-green-400 transition-colors duration-200 font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/login" className="btn-primary">
                {"Join"}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

        {/* Drawer */}
        <div
          className={`absolute left-0 top-0 h-full w-80 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-6">
            {/* Logo in drawer - Mobile: h-10 (25% larger than original h-8) */}
            <div className="flex items-center justify-between mb-8">
              {/* Calculated width for 3:1 aspect ratio with height 40px (h-10) */}
              <Image src="/namforex-logo.png" alt="NAMFOREX Logo" width={120} height={40} className="object-contain" />
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation items */}
            <nav className="space-y-4">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 p-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-200"
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              })}
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 p-3 rounded-lg bg-green-600 hover:bg-green-700 text-white transition-colors duration-200 mt-6"
              >
                <LogIn size={20} />
                <span className="font-medium">Login</span>
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}
