import { Wallet, Shield, Clock, DollarSign, ArrowRight } from "lucide-react"
import { Footer } from "@/components/footer"

const cryptoOptions = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    fee: "0.5%",
    minAmount: "$100",
    processingTime: "10-30 minutes",
    icon: "₿",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    fee: "0.8%",
    minAmount: "$50",
    processingTime: "5-15 minutes",
    icon: "Ξ",
  },
  {
    name: "USDT",
    symbol: "USDT",
    fee: "1%",
    minAmount: "$25",
    processingTime: "2-10 minutes",
    icon: "₮",
  },
  {
    name: "Binance Coin",
    symbol: "BNB",
    fee: "0.6%",
    minAmount: "$50",
    processingTime: "5-15 minutes",
    icon: "BNB",
  },
]

const withdrawalSteps = [
  {
    step: 1,
    title: "Request Withdrawal",
    description: "Submit your withdrawal request with the desired cryptocurrency and amount",
  },
  {
    step: 2,
    title: "Verification",
    description: "Our team verifies your request and confirms the transaction details",
  },
  {
    step: 3,
    title: "Processing",
    description: "Your withdrawal is processed securely through our encrypted systems",
  },
  {
    step: 4,
    title: "Completion",
    description: "Receive your cryptocurrency in your designated wallet address",
  },
]

export default function CryptoWithdrawalPage() {
  return (
    <div className="pt-16 min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Crypto Withdrawals</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12">
            Fast, secure, and reliable cryptocurrency withdrawal services with competitive rates and multiple supported
            currencies.
          </p>

          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">100%</h3>
              <p className="text-slate-400">Secure</p>
            </div>
            <div className="text-center">
              <Clock className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">{"<30"}</h3>
              <p className="text-slate-400">Minutes</p>
            </div>
            <div className="text-center">
              <DollarSign className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Low</h3>
              <p className="text-slate-400">Fees</p>
            </div>
            <div className="text-center">
              <Wallet className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">10+</h3>
              <p className="text-slate-400">Cryptocurrencies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Cryptocurrencies */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Supported <span className="gradient-text">Cryptocurrencies</span>
            </h2>
            <p className="text-xl text-slate-400">Choose from our wide range of supported cryptocurrencies</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cryptoOptions.map((crypto) => (
              <div key={crypto.symbol} className="trading-card text-center">
                <div className="text-4xl font-bold text-green-400 mb-4">{crypto.icon}</div>
                <h3 className="text-xl font-bold mb-2">{crypto.name}</h3>
                <p className="text-slate-400 mb-4">{crypto.symbol}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Fee:</span>
                    <span className="text-green-400 font-semibold">{crypto.fee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Min Amount:</span>
                    <span className="text-white">{crypto.minAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Processing:</span>
                    <span className="text-white">{crypto.processingTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Withdrawal Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple <span className="gradient-text">Withdrawal Process</span>
            </h2>
            <p className="text-xl text-slate-400">Four easy steps to get your cryptocurrency</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {withdrawalSteps.map((step, index) => (
              <div key={step.step} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {step.step}
                  </div>
                  {index < withdrawalSteps.length - 1 && (
                    <ArrowRight className="absolute top-6 -right-4 w-8 h-8 text-green-400 hidden md:block" />
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Withdraw</span>?
          </h2>
          <p className="text-xl text-slate-400 mb-8">Start your secure cryptocurrency withdrawal process today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">Start Withdrawal</button>
            <button className="btn-secondary">Contact Support</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
