import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Mayuresh Kothalkar",
    company: "Guess My College (GMC)",
    role: "CEO",
    content:
      "Swaffy transformed our online presence completely. Our website traffic increased by 300% and lead generation improved by 250% within just 2 months.",
    rating: 5,
    image: "/placeholder-user.jpg",
  },
  {
    name: "Jay Somvanshi",
    company: "E-Commerce Plus",
    role: "Marketing Director",
    content:
      "The ROI we've seen from Swaffy's PPC campaigns is incredible. They've helped us scale our business while maintaining profitable ad spend.",
    rating: 5,
    image: "/placeholder-user.jpg",
  },
  {
    name: "Bhavesh Bari",
    company: "Portfolio Website",
    role: "Owner",
    content:
      "Their SEO expertise brought us from page 3 to the top of Google for our main keywords. The increase in organic traffic has been game-changing.",
    rating: 5,
    image: "/placeholder-user.jpg",
  },
  // {
  //   name: "David Thompson",
  //   company: "Restaurant Group",
  //   role: "Owner",
  //   content:
  //     "Swaffy's social media strategy helped us build a loyal community of customers. Our engagement rates and foot traffic have never been higher.",
  //   rating: 5,
  //   image: "/professional-restaurant-owner.png",
  // },
  // {
  //   name: "Lisa Park",
  //   company: "Fashion Boutique",
  //   role: "Brand Manager",
  //   content:
  //     "The website redesign and digital marketing strategy they created for us resulted in a 400% increase in online sales. Absolutely phenomenal work.",
  //   rating: 5,
  //   image: "/professional-woman-brand-manager.jpg",
  // },
  // {
  //   name: "James Wilson",
  //   company: "B2B Solutions",
  //   role: "VP of Sales",
  //   content:
  //     "Their content marketing and lead generation strategies have filled our sales pipeline. We've closed more deals this year than ever before.",
  //   rating: 5,
  //   image: "/professional-man-vp-sales.jpg",
  // },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-xl  max-w-3xl mx-auto text-pretty text-black">
            Don't just take our word for it. Here's what our satisfied clients have to say about the results we've
            delivered for their businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-black mb-6 text-pretty">"{testimonial.content}"</blockquote>
                <div className="flex items-center">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <div className="font-semibold text-black">{testimonial.name}</div>
                    <div className="text-sm text-black">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
