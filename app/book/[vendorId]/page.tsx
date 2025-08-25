"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CalendarIcon, Clock, MapPin, Star, ShoppingCart, CreditCard, Shield, CheckCircle } from "lucide-react"
import { format } from "date-fns"

// Mock vendor data
const mockVendor = {
  id: "1",
  name: "Elegant Moments Photography",
  owner: "Sarah Johnson",
  avatar: "/vendor-avatar.png",
  rating: 4.9,
  reviewCount: 127,
  location: "Edinburgh, Scotland",
  responseTime: "Usually responds within 2 hours",
  services: [
    {
      id: "1",
      name: "Full Day Wedding Photography",
      description: "Complete wedding day coverage from preparation to reception",
      basePrice: 1200,
      maxPrice: 2500,
      duration: "8-12 hours",
      features: ["High-resolution images", "Online gallery", "USB with all photos", "Print release"],
      extras: [
        { id: "1", name: "Second photographer", price: 400, description: "Additional photographer for more coverage" },
        { id: "2", name: "Engagement session", price: 300, description: "Pre-wedding couple photoshoot" },
        { id: "3", name: "Photo album", price: 200, description: "Premium printed photo album" },
        { id: "4", name: "Same-day preview", price: 150, description: "10-15 edited photos delivered same day" },
      ],
    },
    {
      id: "2",
      name: "Engagement Session",
      description: "Romantic couple photography session",
      basePrice: 300,
      maxPrice: 500,
      duration: "1-2 hours",
      features: ["50+ edited photos", "Online gallery", "Print release"],
      extras: [
        { id: "5", name: "Additional location", price: 100, description: "Second shooting location" },
        { id: "6", name: "Outfit change", price: 50, description: "Time for wardrobe change" },
      ],
    },
  ],
  availability: {
    "2024-06-15": true,
    "2024-06-22": true,
    "2024-06-29": false,
    "2024-07-06": true,
    "2024-07-13": true,
    "2024-07-20": false,
  },
}

export default function BookVendorPage() {
  const params = useParams()
  const [selectedService, setSelectedService] = useState(mockVendor.services[0])
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])
  const [eventDetails, setEventDetails] = useState({
    eventType: "wedding",
    guestCount: "",
    venue: "",
    specialRequests: "",
  })
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const calculateTotal = () => {
    let total = selectedService.basePrice
    selectedExtras.forEach((extraId) => {
      const extra = selectedService.extras.find((e) => e.id === extraId)
      if (extra) total += extra.price
    })
    return total
  }

  const handleExtraToggle = (extraId: string) => {
    setSelectedExtras((prev) => (prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]))
  }

  const isDateAvailable = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd")
    return mockVendor.availability[dateStr] !== false
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Vendor Info */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={mockVendor.avatar || "/placeholder.svg"} alt={mockVendor.name} />
                    <AvatarFallback>
                      {mockVendor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-2xl font-bold font-serif">{mockVendor.name}</h1>
                    <p className="text-muted-foreground">by {mockVendor.owner}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{mockVendor.rating}</span>
                        <span className="text-muted-foreground">({mockVendor.reviewCount} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{mockVendor.location}</span>
                      </div>
                    </div>
                    <p className="text-sm text-green-600 mt-1">{mockVendor.responseTime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Service Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Service</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedService.id}
                  onValueChange={(value) => {
                    const service = mockVendor.services.find((s) => s.id === value)
                    if (service) setSelectedService(service)
                  }}
                  className="space-y-4"
                >
                  {mockVendor.services.map((service) => (
                    <div key={service.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value={service.id} id={service.id} className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor={service.id} className="font-semibold cursor-pointer">
                          {service.name}
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-1">
                            <CreditCard className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-medium">
                              £{service.basePrice} - £{service.maxPrice}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{service.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Date Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal bg-transparent"
                          disabled={!selectedDate}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || !isDateAvailable(date)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium">Availability Legend</h4>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Available</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span>Unavailable</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Optional Extras */}
            <Card>
              <CardHeader>
                <CardTitle>Optional Extras</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedService.extras.map((extra) => (
                    <div key={extra.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <Checkbox
                        id={extra.id}
                        checked={selectedExtras.includes(extra.id)}
                        onCheckedChange={() => handleExtraToggle(extra.id)}
                      />
                      <div className="flex-1">
                        <Label htmlFor={extra.id} className="font-medium cursor-pointer">
                          {extra.name}
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">{extra.description}</p>
                        <p className="text-sm font-medium text-primary mt-1">+£{extra.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Event Details */}
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="eventType">Event Type</Label>
                    <RadioGroup
                      value={eventDetails.eventType}
                      onValueChange={(value) => setEventDetails({ ...eventDetails, eventType: value })}
                      className="mt-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="wedding" id="wedding" />
                        <Label htmlFor="wedding">Wedding</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="engagement" id="engagement" />
                        <Label htmlFor="engagement">Engagement</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="party" id="party" />
                        <Label htmlFor="party">Party/Event</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div>
                    <Label htmlFor="guestCount">Expected Guest Count</Label>
                    <Input
                      id="guestCount"
                      type="number"
                      placeholder="e.g., 100"
                      value={eventDetails.guestCount}
                      onChange={(e) => setEventDetails({ ...eventDetails, guestCount: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="venue">Venue/Location</Label>
                  <Input
                    id="venue"
                    placeholder="e.g., Edinburgh Castle, Private residence"
                    value={eventDetails.venue}
                    onChange={(e) => setEventDetails({ ...eventDetails, venue: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="specialRequests">Special Requests</Label>
                  <Textarea
                    id="specialRequests"
                    placeholder="Any specific requirements or requests..."
                    value={eventDetails.specialRequests}
                    onChange={(e) => setEventDetails({ ...eventDetails, specialRequests: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={contactInfo.name}
                      onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+44 7700 900123"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Booking Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium">{selectedService.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedService.duration}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span>Base price</span>
                    <span>£{selectedService.basePrice}</span>
                  </div>
                </div>

                {selectedExtras.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h5 className="font-medium mb-2">Extras</h5>
                      {selectedExtras.map((extraId) => {
                        const extra = selectedService.extras.find((e) => e.id === extraId)
                        return (
                          extra && (
                            <div key={extra.id} className="flex justify-between items-center text-sm">
                              <span>{extra.name}</span>
                              <span>£{extra.price}</span>
                            </div>
                          )
                        )
                      })}
                    </div>
                  </>
                )}

                <Separator />
                <div className="flex justify-between items-center font-semibold text-lg">
                  <span>Total</span>
                  <span>£{calculateTotal()}</span>
                </div>

                {selectedDate && (
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2 text-sm">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{format(selectedDate, "EEEE, MMMM do, yyyy")}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Secure booking with payment protection</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Free cancellation up to 48 hours before event</span>
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  disabled={!selectedDate || !contactInfo.name || !contactInfo.email}
                >
                  Continue to Payment
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
