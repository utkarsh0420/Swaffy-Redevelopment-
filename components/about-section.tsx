import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

const stats = [
  {
    icon: Users,
    number: "20+",
    label: "Satisfied Clients",
    description: "Businesses trust us with their digital marketing",
  },
  {
    icon: Target,
    number: "250%",
    label: "Average ROI",
    description: "Return on investment for our clients",
  },
  {
    icon: Award,
    number: "3+",
    label: "Awards Won",
    description: "Recognition for excellence in digital marketing",
  },
  {
    icon: TrendingUp,
    number: "0.5M+",
    label: "Leads Generated",
    description: "Quality leads delivered to our clients",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              About Swaffy Digital Marketing Agency
            </h2>


            <p className="text-lg text-black mb-8 text-pretty">
              Our data-driven approach combines creativity with analytics to deliver campaigns that not only look great
              but also drive real business results. We believe in transparency, measurable outcomes, and building
              long-term partnerships with our clients.
            </p>

            {/* Founder Photo */}
            <div className="flex items-center gap-4 mb-10">
              <Image
                src="/founder.jpg" // replace with your image path
                alt="Founder of Swaffy Digital Marketing"
                width={80}
                height={80}
                className="w-20 h-20 rounded-full object-cover border border-secondary shadow-md"
              />
              <div>
                <h3 className="text-lg font-semibold text-foreground">Dnyaneshwar Patil </h3>
                <p className="text-sm text-black">Founder & CEO</p>
              </div>
            </div>


            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-secondary rounded-full mt-3 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Data-Driven Strategies</h3>
                  <p className="text-black">
                    Every decision backed by comprehensive analytics and market research
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-secondary rounded-full mt-3 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Transparent Reporting</h3>
                  <p className="text-black">
                    Clear, detailed reports showing exactly how your campaigns are performing
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-secondary rounded-full mt-3 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Dedicated Support</h3>
                  <p className="text-black">Personal account managers committed to your success</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-border hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="font-semibold text-foreground mb-2">{stat.label}</div>
                  <div className="text-sm text-black text-pretty">{stat.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
