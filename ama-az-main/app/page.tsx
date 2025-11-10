import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Users, Trophy, ExternalLink, Instagram, Linkedin, MessageCircle, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image src="/images/ama-logo.png" alt="AMA ASU Logo" width={48} height={48} className="rounded-lg" />
              <div>
                <h1 className="text-xl font-bold text-balance">American Marketing Association</h1>
                <p className="text-sm text-muted-foreground">Arizona State University</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">
                <Trophy className="w-3 h-3 mr-1" />
                Top 10 Chapter
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/ama-hero-banner.png" alt="AMA ASU Campus" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-balance mb-6 text-foreground drop-shadow-lg">
              Your Ticket to Real-World Marketing Experience
            </h2>
            <p className="text-xl text-foreground/90 text-pretty mb-8 max-w-2xl mx-auto drop-shadow">
              Network with industry professionals and gain hands-on marketing experience at Arizona State University's
              premier marketing organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="text-lg px-8 py-6 shadow-lg">
                Become a Member
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-background/80 backdrop-blur-sm shadow-lg"
              >
                View Leadership Opportunities
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center bg-background/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="text-3xl font-bold text-primary">1,862</div>
                <div className="text-sm text-muted-foreground">Instagram Followers</div>
              </div>
              <div className="text-center bg-background/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="text-3xl font-bold text-primary">192</div>
                <div className="text-sm text-muted-foreground">Posts & Updates</div>
              </div>
              <div className="text-center bg-background/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="text-3xl font-bold text-primary">Top 10</div>
                <div className="text-sm text-muted-foreground">AMA Chapter Ranking</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meeting Info */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-lg">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl text-balance">Weekly Meetings</CardTitle>
                <CardDescription className="text-lg">
                  Join us every week for networking, learning, and professional development
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  <div className="flex items-center space-x-3 text-lg">
                    <CalendarDays className="w-6 h-6 text-primary" />
                    <span className="font-semibold">Every Wednesday</span>
                  </div>
                  <div className="flex items-center space-x-3 text-lg">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="font-semibold">4:30 PM</span>
                  </div>
                  <Button className="px-8">
                    Get Meeting Details
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-balance mb-4">Why Join AMA at ASU?</h3>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Discover the opportunities that make us a top-ranked chapter
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Professional Networking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">
                  Connect with industry professionals and build relationships that will advance your marketing career.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Leadership Development</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">
                  Take on leadership roles and develop skills that will set you apart in your professional journey.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CalendarDays className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Real-World Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">
                  Gain hands-on marketing experience through projects, competitions, and industry partnerships.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Media & Connect */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-balance mb-4">Stay Connected</h3>
            <p className="text-lg text-muted-foreground text-pretty">
              Follow us on social media and join our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-all hover:scale-105">
              <CardContent className="pt-6">
                <Instagram className="w-8 h-8 text-pink-600 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Instagram</h4>
                <p className="text-sm text-muted-foreground mb-4">@amaazstate</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Follow Us
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all hover:scale-105">
              <CardContent className="pt-6">
                <Linkedin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">LinkedIn</h4>
                <p className="text-sm text-muted-foreground mb-4">AMA ASU</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Connect
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all hover:scale-105">
              <CardContent className="pt-6">
                <MessageCircle className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">GroupMe</h4>
                <p className="text-sm text-muted-foreground mb-4">Group Chat</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Join Chat
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all hover:scale-105">
              <CardContent className="pt-6">
                <Mail className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Newsletter</h4>
                <p className="text-sm text-muted-foreground mb-4">Stay Updated</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Subscribe
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-balance mb-6">Ready to Launch Your Marketing Career?</h3>
            <p className="text-lg text-muted-foreground text-pretty mb-8">
              Join Arizona State University's top-ranked AMA chapter and connect with industry professionals, gain
              real-world experience, and develop leadership skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6">
                Become a Member Today
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                View All Links
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Image src="/images/ama-logo.png" alt="AMA ASU Logo" width={40} height={40} className="rounded-lg" />
              <div>
                <h4 className="font-bold">American Marketing Association</h4>
                <p className="text-sm text-muted-foreground">Arizona State University</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your ticket to real-world marketing experience and networking with industry professionals.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">
                Meetings: Wednesdays at 4:30 PM
              </Link>
              <span>•</span>
              <Link href="#" className="hover:text-primary transition-colors">
                linktr.ee/amaazstate
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
