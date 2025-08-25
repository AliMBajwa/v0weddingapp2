"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Heart,
  MapPin,
  Star,
  Clock,
  Shield,
  Phone,
  Calendar,
  ArrowLeft,
  Share2,
  MessageCircle,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock vendor data - in real app this would come from API
const mockVendor = {
  id: "1",
  name: "Emma's Photography",
  category: "Wedding Photography",
  location: "London, UK",
  rating: 4.9,
  reviews: 127,
  priceRange: "£1,200 - £3,500",
  priceFrom: 1200,
  image: "/wedding-photographer-portfolio.png",
  verified: true,
  responseTime: "Usually responds within 2 hours",
  availability: ["2024-06-15", "2024-07-20", "2024-08-10"],
  tags: ["Wedding", "Portrait", "Engagement"],
  description:
    "Professional wedding photographer with over 8 years of experience capturing love stories across the UK. Specializing in natural, candid moments that tell your unique story.",
  services: [
    { name: "Full Day Wedding Photography", price: "£1,200 - £2,500", duration: "8-12 hours" },
    { name: "Engagement Session", price: "£300 - £500", duration: "1-2 hours" },
    { name: "Bridal Portrait Session", price: "£200 - £400", duration: "1 hour" },
  ],
  portfolio: [
    "/wedding-photographer-portfolio.png",
    "/wedding-ceremony.png",
    "/wedding-reception-photography.png",
    "/engagement-photography-session.png",
    "/bridal-portrait-photography.png",
    "/wedding-couple-photography.png",
  ],
  reviews: [
    {
      id: "1",
      author: "Sarah & James",
      rating: 5,
      date: "2024-01-15",
      content:
        "Emma was absolutely incredible! She captured every special moment of our wedding day perfectly. The photos are stunning and we couldn't be happier.",
      avatar: "/happy-bride-avatar.png",
    },
    {
      id: "2",
      author: "Lisa & Michael",
      rating: 5,
      date: "2023-12-08",
      content:
        "Professional, creative, and so easy to work with. Emma made us feel comfortable throughout the entire process. Highly recommend!",
      avatar: "/wedding-couple-avatar.png",
    },
    {
      id: "3",
      author: "Rachel & Tom",
      rating: 4,
      date: "2023-11-22",
      content:
        "Beautiful photos and great communication. Emma went above and beyond to capture all the details we wanted. Thank you!",
      avatar: "/bride-avatar-smiling.png",
    },
  ],
  faqs: [
    {
      question: "How far in advance should I book?",
      answer: "I recommend booking 6-12 months in advance, especially for peak wedding season (May-September).",
    },
    {
      question: "Do you travel for weddings?",
      answer: "Yes, I'm happy to travel throughout the UK. Travel fees may apply for locations outside London.",
    },
    {
      question: "How many photos will we receive?",
      answer: "You'll receive 300-500 professionally edited high-resolution images, depending on your package.",
    },
    {
      question: "When will we receive our photos?",
      answer: "Your full gallery will be ready within 4-6 weeks after your wedding day.",
    },
  ],
}

export default function VendorDetailPage() {
  const params = useParams()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/browse" className="flex items-center space-x-2">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to search</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSaved(!isSaved)}
                className={isSaved ? "text-primary" : ""}
              >
                <Heart className={`w-4 h-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
                {isSaved ? "Saved" : "Save"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src={mockVendor.portfolio[selectedImageIndex] || "/placeholder.svg"}
                alt={mockVendor.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Portfolio Thumbnails */}
            <div className="grid grid-cols-6 gap-2">
              {mockVendor.portfolio.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square bg-muted rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Portfolio ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Vendor Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h1 className="text-3xl font-bold font-serif">{mockVendor.name}</h1>
                    {mockVendor.verified && (
                      <Badge className="bg-primary text-primary-foreground">
                        <Shield className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-lg text-muted-foreground mb-2">{mockVendor.category}</p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{mockVendor.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{mockVendor.responseTime}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-5 h-5 fill-primary text-primary" />
                    <span className="text-lg font-semibold">{mockVendor.rating}</span>
                    <span className="text-muted-foreground">({mockVendor.reviews.length} reviews)</span>
                  </div>
                  <Badge variant="outline" className="text-sm">
                    {mockVendor.priceRange}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {mockVendor.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-muted-foreground">{mockVendor.description}</p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="services" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="services">Services & Pricing</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="faqs">FAQs</TabsTrigger>
              </TabsList>

              <TabsContent value="services" className="space-y-4">
                {mockVendor.services.map((service, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{service.name}</h4>
                          <p className="text-sm text-muted-foreground">{service.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{service.price}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                {mockVendor.reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={review.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {review.author
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-semibold">{review.author}</h5>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating ? "fill-primary text-primary" : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-muted-foreground text-sm mb-2">{review.date}</p>
                          <p className="text-sm">{review.content}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="faqs" className="space-y-4">
                {mockVendor.faqs.map((faq, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <h5 className="font-semibold mb-2">{faq.question}</h5>
                      <p className="text-muted-foreground text-sm">{faq.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" size="lg">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Request Call
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Check Availability
                </Button>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Next Available Dates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockVendor.availability.slice(0, 3).map((date, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                      <span className="text-sm">{new Date(date).toLocaleDateString()}</span>
                      <CheckCircle className="w-4 h-4 text-primary" />
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  View All Dates
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response Time</span>
                  <span className="text-sm font-medium">2 hours</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Bookings This Year</span>
                  <span className="text-sm font-medium">45+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Years Experience</span>
                  <span className="text-sm font-medium">8+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Repeat Customers</span>
                  <span className="text-sm font-medium">85%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
