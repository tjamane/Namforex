import { Users, Clock, Target, Award, CheckCircle } from "lucide-react"
import { Footer } from "@/components/footer"

const mentorshipPlans = [
  {
    name: "Starter",
    price: "N$199",
    period: "/month",
    description: "Perfect for beginners starting their trading journey",
    features: [
      "Bi-weekly 1:1 sessions (30 min)",
      "Basic trading strategy",
      "Risk management fundamentals",
      "Email support",
      "Trading journal review",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "N$299",
    period: "/month",
    description: "Ideal for serious traders looking to scale",
    features: [
      "Weekly 1:1 sessions (45 min)",
      "Advanced trading strategies",
      "Portfolio optimization",
      "Priority support",
      "Live trading sessions",
      "Custom indicators",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "N$499",
    period: "/month",
    description: "For professional traders seeking mastery",
    features: [
      "Unlimited 1:1 sessions",
      "Institutional strategies",
      "Algorithm development",
      "24/7 direct access",
      "Group mastermind access",
      "Personal trading bot",
    ],
    popular: false,
  },
]

export default function MentorshipPage() {
  return (
    <div className="pt-16 min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Professional Trading Mentorship</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12">
            Learn from experienced traders who have generated millions in profits. Get personalized guidance, proven
            strategies, and the support you need to succeed.
          </p>

          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Users className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">500+</h3>
              <p className="text-slate-400">Students Mentored</p>
            </div>
            <div className="text-center">
              <Target className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">85%</h3>
              <p className="text-slate-400">Success Rate</p>
            </div>
            <div className="text-center">
              <Clock className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">3+</h3>
              <p className="text-slate-400">Years Experience</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">N$2M+</h3>
              <p className="text-slate-400">Profits Generated</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your <span className="gradient-text">Mentorship Plan</span>
            </h2>
            <p className="text-xl text-slate-400">Select the perfect plan to accelerate your trading journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mentorshipPlans.map((plan) => (
              <div
                key={plan.name}
                className={`trading-card relative ${plan.popular ? "border-green-500 scale-105" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-slate-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-green-400">{plan.price}</span>
                    <span className="text-slate-400 ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-slate-700 hover:bg-slate-600 text-white"
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
