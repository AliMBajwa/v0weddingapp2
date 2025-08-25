"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CreditCard, Shield, Lock, CheckCircle, Calendar, MapPin, Clock, ArrowLeft, Smartphone } from "lucide-react"
import Link from "next/link"

// Mock booking data (would come from previous step)
const mockBooking = {
  vendor: {
    name: "Elegant Moments Photography",
    owner: "Sarah Johnson",
    avatar: "/vendor-avatar.png",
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
}

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
  })
  const [billingAddress, setBillingAddress] = useState({
    address: "",
    city: "",
    postcode: "",
    country: "United Kingdom",
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      // Redirect to confirmation page
      window.location.href = "/booking-confirmation"
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-8">
            <Link href="/book/1">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold font-serif">Secure Checkout</h1>
              <p className="text-muted-foreground">Complete your booking with secure payment</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5" />
                    <span>Payment Method</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value="card" id="card" />
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-5 h-5" />
                        <Label htmlFor="card" className="cursor-pointer">
                          Credit/Debit Card
                        </Label>
                      </div>
                      <div className="ml-auto flex space-x-2">
                        <img src="/visa-application-process.png" alt="Visa" className="h-6" />
                        <img src="/mastercard-logo-abstract.png" alt="Mastercard" className="h-6" />
                        <img src="/abstract-credit-card-design.png" alt="Amex" className="h-6" />
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value="paypal" id="paypal" />
                      <div className="flex items-center space-x-3">
                        <img src="/paypal-digital-payment.png" alt="PayPal" className="w-5 h-5" />
                        <Label htmlFor="paypal" className="cursor-pointer">
                          PayPal
                        </Label>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value="klarna" id="klarna" />
                      <div className="flex items-center space-x-3">
                        <img src="/klarna.png" alt="Klarna" className="w-5 h-5" />
                        <Label htmlFor="klarna" className="cursor-pointer">
                          Klarna - Pay in 3 installments
                        </Label>
                      </div>
                      <Badge variant="secondary" className="ml-auto">
                        0% Interest
                      </Badge>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value="clearpay" id="clearpay" />
                      <div className="flex items-center space-x-3">
                        <img src="/clearpay.png" alt="Clearpay" className="w-5 h-5" />
                        <Label htmlFor="clearpay" className="cursor-pointer">
                          Clearpay - Buy now, pay later
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Card Details */}
              {paymentMethod === "card" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Card Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvc">CVC</Label>
                        <Input
                          id="cvc"
                          placeholder="123"
                          value={cardDetails.cvc}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input
                        id="cardName"
                        placeholder="Emma Thompson"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Billing Address */}
              <Card>
                <CardHeader>
                  <CardTitle>Billing Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      placeholder="123 High Street"
                      value={billingAddress.address}
                      onChange={(e) => setBillingAddress({ ...billingAddress, address: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        placeholder="Edinburgh"
                        value={billingAddress.city}
                        onChange={(e) => setBillingAddress({ ...billingAddress, city: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="postcode">Postcode</Label>
                      <Input
                        id="postcode"
                        placeholder="EH1 1YZ"
                        value={billingAddress.postcode}
                        onChange={(e) => setBillingAddress({ ...billingAddress, postcode: e.target.value })}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Security Notice */}
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-6 h-6 text-green-600" />
                    <div>
                      <h4 className="font-medium text-green-800">Secure Payment</h4>
                      <p className="text-sm text-green-700">
                        Your payment information is encrypted and secure. We never store your card details.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Vendor Info */}
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage
                        src={mockBooking.vendor.avatar || "/placeholder.svg"}
                        alt={mockBooking.vendor.name}
                      />
                      <AvatarFallback>
                        {mockBooking.vendor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{mockBooking.vendor.name}</h4>
                      <p className="text-sm text-muted-foreground">by {mockBooking.vendor.owner}</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Service Details */}
                  <div>
                    <h4 className="font-medium">{mockBooking.service.name}</h4>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                      <Clock className="w-4 h-4" />
                      <span>{mockBooking.service.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{mockBooking.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{mockBooking.venue}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Base service</span>
                      <span>£{mockBooking.service.basePrice}</span>
                    </div>
                    {mockBooking.extras.map((extra, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{extra.name}</span>
                        <span>£{extra.price}</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>£{mockBooking.total}</span>
                  </div>

                  {/* Security Features */}
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Lock className="w-4 h-4" />
                      <span>SSL encrypted payment</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Money-back guarantee</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Smartphone className="w-4 h-4" />
                      <span>Instant booking confirmation</span>
                    </div>
                  </div>

                  <Button className="w-full" size="lg" onClick={handlePayment} disabled={isProcessing}>
                    {isProcessing ? "Processing..." : `Pay £${mockBooking.total}`}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By completing this booking, you agree to our Terms of Service and Privacy Policy
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
