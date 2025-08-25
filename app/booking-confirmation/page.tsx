"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  CheckCircle,
  Calendar,
  MapPin,
  Clock,
  Mail,
  Phone,
  Download,
  MessageCircle,
  Star,
  CreditCard,
} from "lucide-react"
import Link from "next/link"

// Mock confirmation data
const mockConfirmation = {
  bookingId: "BK-2024-001234",
  status: "confirmed",
  vendor: {
    name: "Elegant Moments Photography",
    owner: "Sarah Johnson",
    avatar: "/vendor-avatar.png",
    email: "sarah@elegantmoments.co.uk",
    phone: "+44 7700 900123",
    rating: 4.9,
    reviewCount: 127,
  },
  service: {
    name: "Full Day Wedding Photography",
    duration: "8-12 hours",
    basePrice: 1200,
  },
  extras: [
    { name: "Second photographer", price: 400 },
    { name: "Engagement session", price: 300 },
  ],
  date: "Saturday, June 15th, 2024",
  venue: "Edinburgh Castle",
  total: 1900,
  customer: {
    name: "Emma Thompson",
    email: "emma@example.com",
    phone: "+44 7700 900123",
  },
  paymentMethod: "Visa ending in 1234",
  estimatedDelivery: "Within 2-3 weeks after event",
}

export default function BookingConfirmationPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold font-serif text-green-800 mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground">
              Your booking has been successfully confirmed. You'll receive a confirmation email shortly.
            </p>
          </div>

          {/* Booking Details */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Booking Details</CardTitle>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {mockConfirmation.status.charAt(0).toUpperCase() + mockConfirmation.status.slice(1)}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Booking ID: {mockConfirmation.bookingId}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Vendor Info */}
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage
                    src={mockConfirmation.vendor.avatar || "/placeholder.svg"}
                    alt={mockConfirmation.vendor.name}
                  />
                  <AvatarFallback>
                    {mockConfirmation.vendor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold font-serif">{mockConfirmation.vendor.name}</h3>
                  <p className="text-muted-foreground">by {mockConfirmation.vendor.owner}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{mockConfirmation.vendor.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({mockConfirmation.vendor.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/messages/${mockConfirmation.bookingId}`}>
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message Vendor
                    </Link>
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Service & Event Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Service Details</h4>
                  <div className="space-y-2">
                    <p className="font-medium">{mockConfirmation.service.name}</p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{mockConfirmation.service.duration}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Event Details</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{mockConfirmation.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{mockConfirmation.venue}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contact Information */}
              <div>
                <h4 className="font-semibold mb-3">Vendor Contact</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <a href={`mailto:${mockConfirmation.vendor.email}`} className="text-primary hover:underline">
                      {mockConfirmation.vendor.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <a href={`tel:${mockConfirmation.vendor.phone}`} className="text-primary hover:underline">
                      {mockConfirmation.vendor.phone}
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Summary */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Base service</span>
                  <span>£{mockConfirmation.service.basePrice}</span>
                </div>
                {mockConfirmation.extras.map((extra, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{extra.name}</span>
                    <span>£{extra.price}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total Paid</span>
                  <span>£{mockConfirmation.total}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <CreditCard className="w-4 h-4" />
                  <span>Paid with {mockConfirmation.paymentMethod}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>What Happens Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <div>
                    <h5 className="font-medium">Vendor Confirmation</h5>
                    <p className="text-sm text-muted-foreground">
                      Your vendor will confirm the booking details and may reach out with additional questions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <div>
                    <h5 className="font-medium">Pre-Event Planning</h5>
                    <p className="text-sm text-muted-foreground">
                      Work with your vendor to finalize details, timeline, and any special requirements.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <div>
                    <h5 className="font-medium">Event Day</h5>
                    <p className="text-sm text-muted-foreground">
                      Your vendor will provide the agreed services on your special day.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    4
                  </div>
                  <div>
                    <h5 className="font-medium">Delivery</h5>
                    <p className="text-sm text-muted-foreground">
                      Receive your final deliverables: {mockConfirmation.estimatedDelivery}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" asChild>
              <Link href="/my-bookings">View All Bookings</Link>
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </Button>
            <Button asChild>
              <Link href="/">Continue Browsing</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
