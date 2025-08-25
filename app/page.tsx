import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Heart, MapPin, Star, Users, Camera, Utensils, Palette, Music } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">WeddingVendor</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
              <Button size="sm">Sign Up</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 font-serif">
            Your Perfect Wedding
            <span className="text-primary block">Starts Here</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse, compare and book trusted vendors for your special day. From photographers to caterers, find
            everything you need in one place.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="Search for vendors (e.g., photographers in London)" className="pl-10 h-12" />
              </div>
              <Button size="lg" className="h-12 px-8">
                Search Vendors
              </Button>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { icon: Camera, label: "Photography" },
              { icon: Utensils, label: "Catering" },
              { icon: Palette, label: "Makeup" },
              { icon: Music, label: "Music & DJ" },
              { icon: Users, label: "Venues" },
            ].map((category, index) => (
              <Button key={index} variant="outline" className="flex items-center space-x-2 bg-transparent">
                <category.icon className="w-4 h-4" />
                <span>{category.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 font-serif">Featured Vendors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Emma's Photography",
                category: "Wedding Photography",
                location: "London, UK",
                rating: 4.9,
                reviews: 127,
                price: "From £1,200",
                image: "/wedding-photographer-portfolio.png",
              },
              {
                name: "Gourmet Catering Co.",
                category: "Wedding Catering",
                location: "Manchester, UK",
                rating: 4.8,
                reviews: 89,
                price: "From £45/person",
                image: "/elegant-wedding-catering-setup.png",
              },
              {
                name: "Bella Makeup Studio",
                category: "Bridal Makeup",
                location: "Birmingham, UK",
                rating: 5.0,
                reviews: 156,
                price: "From £300",
                image: "/bridal-makeup-artist-portfolio.png",
              },
            ].map((vendor, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted relative">
                  <img
                    src={vendor.image || "/placeholder.svg"}
                    alt={vendor.name}
                    className="w-full h-full object-cover"
                  />
                  <Button size="sm" variant="secondary" className="absolute top-2 right-2">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{vendor.name}</h4>
                      <p className="text-sm text-muted-foreground">{vendor.category}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {vendor.price}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{vendor.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{vendor.rating}</span>
                      <span className="text-sm text-muted-foreground">({vendor.reviews})</span>
                    </div>
                    <Button size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 font-serif">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Browse & Compare",
                description: "Search through hundreds of verified vendors. Compare prices, reviews, and portfolios.",
              },
              {
                step: "2",
                title: "Book & Pay Securely",
                description: "Book your chosen vendors with secure payments. Track your bookings in one place.",
              },
              {
                step: "3",
                title: "Enjoy Your Day",
                description: "Relax knowing everything is organized. Your vendors will deliver an amazing experience.",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h4 className="text-xl font-semibold mb-3 font-serif">{step.title}</h4>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4 font-serif">Ready to Plan Your Perfect Day?</h3>
          <p className="text-lg mb-8 opacity-90">Join thousands of couples who found their dream vendors with us.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Browse Vendors
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              List Your Business
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <h4 className="text-lg font-bold">WeddingVendor</h4>
              </div>
              <p className="text-muted-foreground text-sm">Your trusted marketplace for wedding and party vendors.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-3">For Customers</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Browse Vendors</li>
                <li>How It Works</li>
                <li>Customer Support</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">For Vendors</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>List Your Business</li>
                <li>Vendor Dashboard</li>
                <li>Pricing</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Company</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 WeddingVendor. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
