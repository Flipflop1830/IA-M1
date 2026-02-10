import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { DestinationsSection } from "@/components/destinations-section"
import { QuizSection } from "@/components/quiz-section"
import { BookingSection } from "@/components/booking-section"
import { ChatbotWidget } from "@/components/chatbot-widget"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DestinationsSection />
      <QuizSection />
      <BookingSection />
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
