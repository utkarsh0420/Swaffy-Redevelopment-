import type { Metadata } from "next"
import { ContactContent } from "@/components/contact/contact-content"

export const metadata: Metadata = {
  title: "Contact Us — Start a Conversation With Swaffy",
  description:
    "Get in touch with Swaffy to discuss customer acquisition, business automation, CRM systems, custom software development, or a Swaffy Solar OS demo.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return <ContactContent />
}
