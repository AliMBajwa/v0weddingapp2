"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  MessageCircle,
  Star,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { VendorLayout } from "@/components/vendor-layout"

// Mock data for vendor dashboard
const mockDashboardData = {
  stats: {
    totalBookings: 45,
    pendingBookings: 8,
    totalRevenue: 28500,
    averageRating: 4.9,
    responseRate: 95,
    profileViews: 1247,
  },
  recentBookings: [
    {
      id: "1",
      customerName: "Sarah & James",
      service: "Full Day Wedding Photography",
      date: "2024-06-15",
      status: "confirmed",
      amount: 2200,
    },
    {
      id: "2",
      customerName: "Lisa & Michael",
      service: "Engagement Session",
      date: "2024-05-20",
      status: "pending",
      amount: 450,
    },
    {
      id: "3",
      customerName: "Rachel & Tom",
      service: "Bridal Portrait Session",
      date: "2024-05-18",
      status: "completed",
      amount: 350,
    },
    {
      id: "4",
      customerName: "Emma & David",
      service: "Full Day Wedding Photography",
      date: "2024-07-22",
      status: "pending",
      amount: 2800,
    },
  ],
  upcomingEvents: [
    {
      id: "1",
      title: "Sarah & James Wedding",
      date: "2024-06-15",
      time: "10:00 AM",
      location: "Enchanted Gardens, Bath",
      type: "Wedding Photography",
    },
    {
      id: "2",
      title: "Lisa & Michael Engagement",
      date: "2024-05-20",
      time: "2:00 PM",
      location: "Hyde Park, London",
      type: "Engagement Session",
    },
  ],
  recentMessages: [
    {
      id: "1",
      from: "Sarah Johnson",
      subject: "Wedding Photography Inquiry",
      preview: "Hi Emma, I'm interested in your wedding photography services for...",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: "2",
      from: "Michael Chen",
      subject: "Availability Check",
      preview: "Could you please confirm your availability for August 15th?",
      time: "5 hours ago",
      unread: true,
    },
    {
      id: "3",
      from: "Rachel Williams",
      subject: "Thank you!",
      preview: "Thank you so much for the beautiful photos from our wedding...",
      time: "1 day ago",
      unread: false,
    },
  ],
}

export default function VendorDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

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

  return (
    <VendorLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-serif">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Emma! Here's what's happening with your business.</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Export Data
            </Button>
            <Button size="sm">View Profile</Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
                  <p className="text-2xl font-bold">{mockDashboardData.stats.totalBookings}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div className="flex items-center space-x-2 mt-4">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Requests</p>
                  <p className="text-2xl font-bold">{mockDashboardData.stats.pendingBookings}</p>
                </div>
                <Clock className="w-8 h-8 text-secondary" />
              </div>
              <div className="flex items-center space-x-2 mt-4">
                <AlertCircle className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Requires attention</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">£{mockDashboardData.stats.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
              <div className="flex items-center space-x-2 mt-4">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                  <p className="text-2xl font-bold">{mockDashboardData.stats.averageRating}</p>
                </div>
                <Star className="w-8 h-8 text-primary" />
              </div>
              <div className="flex items-center space-x-2 mt-4">
                <Star className="w-4 h-4 text-primary fill-current" />
                <span className="text-sm text-muted-foreground">127 reviews</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Bookings</CardTitle>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDashboardData.recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-full ${getStatusColor(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                        </div>
                        <div>
                          <h4 className="font-semibold">{booking.customerName}</h4>
                          <p className="text-sm text-muted-foreground">{booking.service}</p>
                          <p className="text-xs text-muted-foreground">{booking.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">£{booking.amount}</p>
                        <Badge className={getStatusColor(booking.status)} variant="secondary">
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDashboardData.upcomingEvents.map((event) => (
                    <div key={event.id} className="p-3 bg-muted rounded-lg">
                      <h5 className="font-semibold text-sm">{event.title}</h5>
                      <p className="text-xs text-muted-foreground">{event.type}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">{event.date}</span>
                        <span className="text-xs text-muted-foreground">{event.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                  View Calendar
                </Button>
              </CardContent>
            </Card>

            {/* Recent Messages */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Messages</CardTitle>
                  <Badge variant="secondary">
                    {mockDashboardData.recentMessages.filter((msg) => msg.unread).length} new
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockDashboardData.recentMessages.slice(0, 3).map((message) => (
                    <div
                      key={message.id}
                      className={`p-3 rounded-lg ${message.unread ? "bg-muted" : "bg-transparent"}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h6 className="font-semibold text-sm">{message.from}</h6>
                        <span className="text-xs text-muted-foreground">{message.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">{message.subject}</p>
                      <p className="text-xs text-muted-foreground truncate">{message.preview}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  View All Messages
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Update Availability
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Users className="w-4 h-4 mr-2" />
                  Add New Service
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Star className="w-4 h-4 mr-2" />
                  View Reviews
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </VendorLayout>
  )
}
