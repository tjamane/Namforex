"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Users, Signal, Wallet, Shield } from "lucide-react"

const services = [
  {
    icon: Users,
    title: "Personal Mentorship",
    description: "One-on-one guidance from professional traders with proven track records.",
    features: ["Weekly 1:1 Sessions", "Personalized Strategy", "Risk Management", "Portfolio Review"],
    price: "N$299/month",
    href: "/mentorship",
  },
  {
    icon: Signal,
    title: "Live Trading Signals",
    description: "Real-time trading signals with detailed analysis and entry/exit points.",
    features: ["Daily Signals", "Risk/Reward Ratios", "Market Analysis", "24/7 Support"],
    price: "N$99/month",
    href: "/signals",
  },
  {
    icon: Wallet,
    title: "Crypto Withdrawals",
    description: "Secure and fast cryptocurrency withdrawal services with competitive rates.",
    features: ["Multiple Cryptos", "Low Fees", "Fast Processing", "Secure Transactions"],
    price: "From 1%",
    href: "/crypto-withdrawal",
  },
]

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger the animation of cards
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Our Services</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Comprehensive trading solutions designed to accelerate your success in forex and crypto markets
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const isVisible = visibleCards.includes(index)

            return (
              <div
                key={service.title}
                className={`trading-card transform transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/10 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-slate-400">{service.description}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-slate-300">
                      <Shield className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-4">{service.price}</div>
                  <Link href={service.href} className="btn-primary w-full block text-center">
                    Learn More
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
