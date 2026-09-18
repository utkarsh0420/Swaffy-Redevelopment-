"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Calendar } from "lucide-react"

export function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "53629de3-2da0-4a04-b4fa-bea10777e428", 
          subject: "New Contact Form Submission",
          ...formData,
        }),
      })

      const result = await res.json()
      if (result.success) {
        alert("Thank you! Your message has been sent successfully.")
        setFormData({
          name: "",
          email: "",
          company: "",
          service: "",
          budget: "",
          message: "",
        })
      } else {
        alert("Something went wrong. Please try again later.")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Failed to send message. Please check your connection.")
    } finally {
      setLoading(false)
    }
  }


  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 text-balance">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-black max-w-3xl mx-auto text-pretty">
            Get in touch with our digital marketing experts today. We'll analyze your current situation and create a
            custom strategy to achieve your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-black mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-secondary mr-3" />
                    <span className="text-black">dnyan@swaffy.com</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-secondary mr-3" />
                    <span className="text-black">+91 9421809738</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-secondary mr-3" />
                    <span className="text-black">Pune, Maharastra, India 411001</span>
                  </div>
                </div>
              </div>

              {/* Cal.com Integration */}
              <Card className="border-secondary/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-black">
                    <Calendar className="h-5 w-5 text-secondary mr-2" />
                    Schedule a Call
                  </CardTitle>
                  <CardDescription className="text-black">Book a free 30-minute consultation with our marketing experts</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    onClick={() => window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")}
                  >
                    Book Free Consultation
                  </Button>
                </CardContent>
              </Card>

              

              <div>
                <h4 className="font-semibold text-black mb-3">Office Hours</h4>
                <div className="space-y-2 text-sm text-black">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-black">Send us a Message</CardTitle>
                <CardDescription className="text-black">Fill out the form below and we'll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                        className="border-border focus:border-secondary "
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                        className="border-border focus:border-secondary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        className="border-border focus:border-secondary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interested In</Label>
                      <Select value={formData.service} onValueChange={(value) => handleChange("service", value)}>
                        <SelectTrigger className="border-border focus:border-secondary">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="seo">Search Engine Optimization</SelectItem>
                          <SelectItem value="ppc">Pay-Per-Click Advertising</SelectItem>
                          <SelectItem value="social">Social Media Marketing</SelectItem>
                          <SelectItem value="web-design">Web Design & Development</SelectItem>
                          <SelectItem value="analytics">Analytics & Reporting</SelectItem>
                          <SelectItem value="content">Content Marketing</SelectItem>
                          <SelectItem value="all">All Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">Monthly Budget Range</Label>
                    <Select value={formData.budget} onValueChange={(value) => handleChange("budget", value)}>
                      <SelectTrigger className="border-border focus:border-secondary">
                        <SelectValue placeholder="Select your budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-5k">Under $5,000</SelectItem>
                        <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                        <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                        <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                        <SelectItem value="over-50k">Over $50,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project and goals..."
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                      rows={5}
                      className="border-border focus:border-secondary resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg py-3"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>

                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
