"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Calendar,
  MapPin,
  MessageCircle,
  Star,
  Search,
  Filter,
  Download,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react"
import Link from "next/link"

// Mock bookings data
const mockBookings = [
  {
    id: "BK-2024-001234",
    status: "confirmed",
    vendor: {
      name: "Elegant Moments Photography",
      owner: "Sarah Johnson",
      avatar: "/vendor-avatar.png",
      rating: 4.9,
    },
    service: "Full Day Wedding Photography",
    date: "2024-06-15",
    dateFormatted: "Saturday, June 15th, 2024",
    venue: "Edinburgh Castle",
    total: 1900,
    paymentStatus: "paid",
    bookingDate: "2024-05-01",
  },
  {
    id: "BK-2024-001235",
    status: "pending",
    vendor: {
      name: "Highland Catering Co.",
      owner: "James MacLeod",
      avatar: "/diverse-chef-preparing-food.png",
      rating: 4.7,
    },
    service: "Wedding Reception Catering",
    date: "2024-07-20",
    dateFormatted: "Saturday, July 20th, 2024",
    venue: "Loch Lomond Resort",
    total: 3500,
    paymentStatus: "pending",
    bookingDate: "2024-05-15",
  },
  {
    id: "BK-2024-001236",
    status: "completed",
    vendor: {
      name: "Celtic Strings Quartet",
      owner: "Fiona Campbell",
      avatar: "/diverse-musician-ensemble.png",
      rating: 4.8,
    },
    service: "Wedding Ceremony Music",
    date: "2024-04-12",
    dateFormatted: "Friday, April 12th, 2024",
    venue: "St. Giles Cathedral",
    total: 800,
    paymentStatus: "paid",
    bookingDate: "2024-02-20",
  },
  {
    id: "BK-2024-001237",
    status: "cancelled",
    vendor: {
      name: "Blooming Beautiful Florists",
      owner: "Emma Wilson",
      avatar: "/florist-shop.png",
      rating: 4.6,
    },
    service: "Wedding Flower Arrangements",
    date: "2024-05-25",
    dateFormatted: "Saturday, May 25th, 2024",
    venue: "Private Garden",
    total: 1200,
    paymentStatus: "refunded",
    bookingDate: "2024-03-10",
  },
]

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState(mockBookings)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBooking, setSelectedBooking] = useState<any>(null)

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
        return <AlertCircle className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "cancelled":
        return <XCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const filterBookings = (status?: string) => {
    let filtered = bookings
    if (status) {
      filtered = filtered.filter((booking) => booking.status === status)
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (booking) =>
          booking.vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          booking.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
          booking.venue.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }
    return filtered
  }

  const BookingCard = ({ booking }: { booking: any }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={booking.vendor.avatar || "/placeholder.svg"} alt={booking.vendor.name} />
              <AvatarFallback>
                {booking.vendor.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{booking.vendor.name}</h3>
              <p className="text-sm text-muted-foreground">by {booking.vendor.owner}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs">{booking.vendor.rating}</span>
              </div>
            </div>
          </div>
          <Badge className={getStatusColor(booking.status)}>
            {getStatusIcon(booking.status)}
            <span className="ml-1 capitalize">{booking.status}</span>
          </Badge>
        </div>

        <div className="space-y-2 mb-4">
          <h4 className="font-medium">{booking.service}</h4>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{booking.dateFormatted}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{booking.venue}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold">£{booking.total}</p>
            <p className="text-xs text-muted-foreground">
              Payment: <span className="capitalize">{booking.paymentStatus}</span>
            </p>
          </div>
          <div className="flex space-x-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" onClick={() => setSelectedBooking(booking)}>
                  View Details
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Booking Details</DialogTitle>
                  <DialogDescription>Booking ID: {booking.id}</DialogDescription>
                </DialogHeader>
                {selectedBooking && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage
                          src={selectedBooking.vendor.avatar || "/placeholder.svg"}
                          alt={selectedBooking.vendor.name}
                        />
                        <AvatarFallback>
                          {selectedBooking.vendor.name
                            .split(" ")
                            .map((n: string) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-semibold">{selectedBooking.vendor.name}</h3>
                        <p className="text-muted-foreground">by {selectedBooking.vendor.owner}</p>
                        <Badge className={getStatusColor(selectedBooking.status)}>
                          {getStatusIcon(selectedBooking.status)}
                          <span className="ml-1 capitalize">{selectedBooking.status}</span>
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium mb-2">Service</h5>
                        <p>{selectedBooking.service}</p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2">Total</h5>
                        <p className="text-lg font-semibold">£{selectedBooking.total}</p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2">Event Date</h5>
                        <p>{selectedBooking.dateFormatted}</p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2">Venue</h5>
                        <p>{selectedBooking.venue}</p>
                      </div>
                    </div>
                  </div>
                )}
                <DialogFooter>
                  <Button variant="outline" asChild>
                    <Link href={`/messages/${selectedBooking?.id}`}>
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message Vendor
                    </Link>
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Receipt
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/messages/${booking.id}`}>
                <MessageCircle className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold font-serif">My Bookings</h1>
              <p className="text-muted-foreground">Manage your event bookings and communicate with vendors</p>
            </div>
            <Button asChild>
              <Link href="/browse">Book New Service</Link>
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search bookings..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bookings Tabs */}
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All ({bookings.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({filterBookings("pending").length})</TabsTrigger>
              <TabsTrigger value="confirmed">Confirmed ({filterBookings("confirmed").length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({filterBookings("completed").length})</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled ({filterBookings("cancelled").length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {filterBookings().map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {filterBookings("pending").map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="confirmed" className="space-y-4">
              {filterBookings("confirmed").map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {filterBookings("completed").map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="cancelled" className="space-y-4">
              {filterBookings("cancelled").map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>
          </Tabs>

          {filterBookings().length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery ? "Try adjusting your search terms" : "Start planning your perfect event"}
              </p>
              <Button asChild>
                <Link href="/browse">Browse Services</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
