import { Signal, TrendingUp, Clock, Target, CheckCircle } from "lucide-react"
import { Footer } from "@/components/footer"

const signalPlans = [
  {
    name: "Basic Signals",
    price: "$49",
    period: "/month",
    description: "Essential trading signals for beginners",
    features: [
      "5-10 signals per week",
      "Forex & major crypto pairs",
      "Basic analysis",
      "Email notifications",
      "Stop loss & take profit levels",
    ],
    popular: false,
  },
  {
    name: "Premium Signals",
    price: "$99",
    period: "/month",
    description: "Advanced signals with detailed analysis",
    features: [
      "15-20 signals per week",
      "All forex & crypto pairs",
      "Detailed market analysis",
      "Real-time notifications",
      "Risk/reward ratios",
      "Entry timing guidance",
    ],
    popular: true,
  },
  {
    name: "VIP Signals",
    price: "$199",
    period: "/month",
    description: "Exclusive signals with live support",
    features: [
      "Unlimited daily signals",
      "All markets coverage",
      "Live trading room access",
      "Instant notifications",
      "Personal signal alerts",
      "24/7 support",
      "Strategy explanations",
    ],
    popular: false,
  },
]

const recentSignals = [
  {
    pair: "EUR/USD",
    type: "BUY",
    entry: "1.0850",
    stopLoss: "1.0820",
    takeProfit: "1.0920",
    status: "Profit",
    pips: "+70",
    time: "2 hours ago",
  },
  {
    pair: "BTC/USD",
    type: "SELL",
    entry: "42,500",
    stopLoss: "43,000",
    takeProfit: "41,200",
    status: "Profit",
    pips: "+1300",
    time: "5 hours ago",
  },
  {
    pair: "GBP/JPY",
    type: "BUY",
    entry: "185.20",
    stopLoss: "184.50",
    takeProfit: "186.80",
    status: "Active",
    pips: "Running",
    time: "1 hour ago",
  },
]

export default function SignalsPage() {
  return (
    <div className="pt-16 min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Live Trading Signals</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12">
            Get real-time trading signals with detailed analysis, precise entry points, and risk management guidance
            from our expert traders.
          </p>

          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Signal className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">100+</h3>
              <p className="text-slate-400">Signals Weekly</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">85%</h3>
              <p className="text-slate-400">Win Rate</p>
            </div>
            <div className="text-center">
              <Clock className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">24/7</h3>
              <p className="text-slate-400">Market Coverage</p>
            </div>
            <div className="text-center">
              <Target className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">3:1</h3>
              <p className="text-slate-400">Avg Risk/Reward</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Signals */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Recent <span className="gradient-text">Signal Performance</span>
            </h2>
            <p className="text-xl text-slate-400">See our latest trading signals and their results</p>
          </div>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {recentSignals.map((signal, index) => (
              <div key={index} className="trading-card">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        signal.type === "BUY" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {signal.type}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{signal.pair}</h3>
                      <p className="text-slate-400 text-sm">{signal.time}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-slate-400 text-sm">Entry</p>
                      <p className="font-semibold">{signal.entry}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">Stop Loss</p>
                      <p className="font-semibold">{signal.stopLoss}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">Take Profit</p>
                      <p className="font-semibold">{signal.takeProfit}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">Result</p>
                      <p
                        className={`font-semibold ${
                          signal.status === "Profit"
                            ? "text-green-400"
                            : signal.status === "Active"
                              ? "text-yellow-400"
                              : "text-red-400"
                        }`}
                      >
                        {signal.pips}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your <span className="gradient-text">Signal Plan</span>
            </h2>
            <p className="text-xl text-slate-400">Select the perfect plan for your trading needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {signalPlans.map((plan) => (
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
                  Subscribe Now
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
