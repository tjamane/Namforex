import HeroSection from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Home | NAMFOREX",
  description: "Register for Forex mentorship, get signals, and trade smarter with NAMFOREX.",
}

export default function HomePage() {
  return (
    <div className="pt-16">
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <Footer />
    </div>
  )
}
