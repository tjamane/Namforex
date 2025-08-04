"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppWidget() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "+264 81 247 4144" // Replace with actual WhatsApp number
    const message = encodeURIComponent("Hi! I'm interested in NAMFOREX trading services.")
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} />
    </button>
  )
}
