import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, MousePointer, Share2, Palette, BarChart3, Megaphone } from "lucide-react"

const services = [
  {
    icon: Search,
    title: "Search Engine Optimization",
    description: "Boost your organic visibility and drive qualified traffic with our proven SEO strategies.",
    features: ["Keyword Research", "On-Page Optimization", "Technical SEO", "Link Building"],
  },
  {
    icon: MousePointer,
    title: "Pay-Per-Click Advertising",
    description: "Maximize your ROI with targeted PPC campaigns across Google, Facebook, and other platforms.",
    features: ["Google Ads", "Facebook Ads", "Campaign Optimization", "Conversion Tracking"],
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Build your brand presence and engage with your audience across all social platforms.",
    features: ["Content Strategy", "Community Management", "Influencer Marketing", "Social Analytics"],
  },
  {
    icon: Palette,
    title: "Web Design & Development",
    description: "Create stunning, conversion-optimized websites that represent your brand perfectly.",
    features: ["Responsive Design", "UX/UI Optimization", "E-commerce Solutions", "Performance Optimization"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Make data-driven decisions with comprehensive analytics and detailed performance reports.",
    features: ["Google Analytics", "Custom Dashboards", "ROI Tracking", "Monthly Reports"],
  },
  {
    icon: Megaphone,
    title: "Content Marketing",
    description: "Attract and retain customers with valuable, relevant content that drives action.",
    features: ["Content Strategy", "Blog Writing", "Video Marketing", "Email Campaigns"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Digital Marketing Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We offer comprehensive digital marketing solutions designed to grow your business and maximize your online
            presence across all channels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border hover:border-secondary/50 cursor-pointer"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground group-hover:text-secondary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-black">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-black">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
