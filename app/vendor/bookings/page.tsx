"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  MessageCircle,
} from "lucide-react"
import { VendorLayout } from "@/components/vendor-layout"

// Mock booking data
const mockBookings = [
  {
    id: "1",
    customerName: "Sarah & James Wilson",
    customerEmail: "sarah.wilson@email.com",
    customerPhone: "+44 7700 900123",
    service: "Full Day Wedding Photography",
    date: "2024-06-15",
    time: "10:00 AM - 8:00 PM",
    location: "Enchanted Gardens, Bath",
    status: "pending",
    amount: 2200,
    message: "We're so excited to work with you! Our wedding theme is rustic elegance.",
    createdAt: "2024-03-15",
    eventDetails: {
      guestCount: 120,
      venue: "Enchanted Gardens",
      specialRequests: "Please capture the first dance and cake cutting ceremony",
    },
  },
  {
    id: "2",
    customerName: "Lisa & Michael Chen",
    customerEmail: "lisa.chen@email.com",
    customerPhone: "+44 7700 900456",
    service: "Engagement Session",
    date: "2024-05-20",
    time: "2:00 PM - 4:00 PM",
    location: "Hyde Park, London",
    status: "confirmed",
    amount: 450,
    message: "Looking forward to our engagement shoot in Hyde Park!",
    createdAt: "2024-02-28",
    eventDetails: {
      guestCount: 2,
      venue: "Hyde Park",
      specialRequests: "We'd love some photos by the lake",
    },
  },
  {
    id: "3",
    customerName: "Rachel & Tom Brown",
    customerEmail: "rachel.brown@email.com",
    customerPhone: "+44 7700 900789",
    service: "Bridal Portrait Session",
    date: "2024-05-18",
    time: "11:00 AM - 12:00 PM",
    location: "Studio, London",
    status: "completed",
    amount: 350,
    message: "Thank you for the beautiful bridal portraits!",
    createdAt: "2024-04-10",
    eventDetails: {
      guestCount: 1,
      venue: "Photography Studio",
      specialRequests: "Natural lighting preferred",
    },
  },
  {
    id: "4",
    customerName: "Emma & David Taylor",
    customerEmail: "emma.taylor@email.com",
    customerPhone: "+44 7700 900012",
    service: "Full Day Wedding Photography",
    date: "2024-07-22",
    time: "9:00 AM - 9:00 PM",
    location: "Countryside Manor, Cotswolds",
    status: "pending",
    amount: 2800,
    message: "We'd love to discuss our outdoor ceremony requirements.",
    createdAt: "2024-03-20",
    eventDetails: {
      guestCount: 150,
      venue: "Countryside Manor",
      specialRequests: "Drone photography for outdoor ceremony",
    },
  },
]

export default function VendorBookingsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [responseMessage, setResponseMessage] = useState("")

  const filteredBookings = mockBookings.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "cancelled":
        return <XCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const handleBookingAction = (bookingId: string, action: "accept" | "reject") => {
    console.log(`[v0] ${action} booking ${bookingId} with message:`, responseMessage)
    // TODO: Implement actual booking action logic
    setSelectedBooking(null)
    setResponseMessage("")
  }

  const bookingsByStatus = {
    all: filteredBookings.length,
    pending: filteredBookings.filter((b) => b.status === "pending").length,
    confirmed: filteredBookings.filter((b) => b.status === "confirmed").length,
    completed: filteredBookings.filter((b) => b.status === "completed").length,
    cancelled: filteredBookings.filter((b) => b.status === "cancelled").length,
  }

  return (
    <VendorLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-serif">Bookings</h1>
            <p className="text-muted-foreground">Manage your booking requests and confirmed events</p>
          </div>
          <Button>Export Bookings</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{bookingsByStatus.all}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-yellow-600">{bookingsByStatus.pending}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-600">{bookingsByStatus.confirmed}</p>
              <p className="text-sm text-muted-foreground">Confirmed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">{bookingsByStatus.completed}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-red-600">{bookingsByStatus.cancelled}</p>
              <p className="text-sm text-muted-foreground">Cancelled</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search bookings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`p-2 rounded-full ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{booking.customerName}</h3>
                        <p className="text-muted-foreground">{booking.service}</p>
                      </div>
                      <Badge className={getStatusColor(booking.status)} variant="secondary">
                        {booking.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{booking.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{booking.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{booking.location}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{booking.message}</p>
                  </div>

                  <div className="text-right space-y-2">
                    <p className="text-2xl font-bold">£{booking.amount}</p>
                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedBooking(booking)}
                            className="bg-transparent"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Booking Details</DialogTitle>
                            <DialogDescription>Review and manage this booking request</DialogDescription>
                          </DialogHeader>
                          {selectedBooking && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-sm font-medium">Customer</Label>
                                  <p className="text-sm">{selectedBooking.customerName}</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Service</Label>
                                  <p className="text-sm">{selectedBooking.service}</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Date & Time</Label>
                                  <p className="text-sm">
                                    {selectedBooking.date} at {selectedBooking.time}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Amount</Label>
                                  <p className="text-sm">£{selectedBooking.amount}</p>
                                </div>
                              </div>

                              <div>
                                <Label className="text-sm font-medium">Contact Information</Label>
                                <div className="space-y-1 mt-1">
                                  <div className="flex items-center space-x-2">
                                    <Mail className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm">{selectedBooking.customerEmail}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Phone className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm">{selectedBooking.customerPhone}</span>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <Label className="text-sm font-medium">Event Details</Label>
                                <div className="space-y-1 mt-1">
                                  <p className="text-sm">
                                    <strong>Guests:</strong> {selectedBooking.eventDetails.guestCount}
                                  </p>
                                  <p className="text-sm">
                                    <strong>Venue:</strong> {selectedBooking.eventDetails.venue}
                                  </p>
                                  <p className="text-sm">
                                    <strong>Special Requests:</strong> {selectedBooking.eventDetails.specialRequests}
                                  </p>
                                </div>
                              </div>

                              <div>
                                <Label className="text-sm font-medium">Customer Message</Label>
                                <p className="text-sm mt-1 p-3 bg-muted rounded-lg">{selectedBooking.message}</p>
                              </div>

                              {selectedBooking.status === "pending" && (
                                <div>
                                  <Label htmlFor="response" className="text-sm font-medium">
                                    Response Message
                                  </Label>
                                  <Textarea
                                    id="response"
                                    placeholder="Write your response to the customer..."
                                    value={responseMessage}
                                    onChange={(e) => setResponseMessage(e.target.value)}
                                    className="mt-1"
                                  />
                                </div>
                              )}
                            </div>
                          )}
                          <DialogFooter>
                            {selectedBooking?.status === "pending" && (
                              <div className="flex space-x-2">
                                <Button
                                  variant="outline"
                                  onClick={() => handleBookingAction(selectedBooking.id, "reject")}
                                  className="bg-transparent"
                                >
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Decline
                                </Button>
                                <Button onClick={() => handleBookingAction(selectedBooking.id, "accept")}>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Accept
                                </Button>
                              </div>
                            )}
                            <Button variant="outline" className="bg-transparent">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Send Message
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      {booking.status === "pending" && (
                        <>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <XCircle className="w-4 h-4 mr-2" />
                            Decline
                          </Button>
                          <Button size="sm">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
            <p className="text-muted-foreground">
              {searchQuery || statusFilter !== "all"
                ? "Try adjusting your search or filter criteria"
                : "Your booking requests will appear here"}
            </p>
          </div>
        )}
      </div>
    </VendorLayout>
  )
}
