"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Users,
  Store,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  UserPlus,
} from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"

// Mock admin dashboard data
const dashboardStats = {
  totalUsers: 2847,
  totalVendors: 156,
  totalBookings: 1234,
  totalRevenue: 245600,
  pendingVendors: 12,
  activeBookings: 89,
  monthlyGrowth: {
    users: 12.5,
    vendors: 8.3,
    bookings: 15.2,
    revenue: 18.7,
  },
}

const monthlyData = [
  { month: "Jan", users: 180, vendors: 12, bookings: 85, revenue: 15400 },
  { month: "Feb", users: 220, vendors: 15, bookings: 102, revenue: 18200 },
  { month: "Mar", users: 280, vendors: 18, bookings: 125, revenue: 22100 },
  { month: "Apr", users: 340, vendors: 22, bookings: 148, revenue: 26800 },
  { month: "May", users: 420, vendors: 28, bookings: 175, revenue: 31500 },
  { month: "Jun", users: 485, vendors: 32, bookings: 198, revenue: 35900 },
]

const vendorCategories = [
  { name: "Photography", value: 35, color: "#8B5CF6" },
  { name: "Catering", value: 25, color: "#06B6D4" },
  { name: "Music", value: 15, color: "#10B981" },
  { name: "Flowers", value: 12, color: "#F59E0B" },
  { name: "Venues", value: 8, color: "#EF4444" },
  { name: "Other", value: 5, color: "#6B7280" },
]

const recentActivities = [
  {
    id: 1,
    type: "vendor_signup",
    message: "New vendor application from Highland Catering Co.",
    timestamp: "2 hours ago",
    status: "pending",
  },
  {
    id: 2,
    type: "booking_completed",
    message: "Booking BK-2024-001234 completed successfully",
    timestamp: "4 hours ago",
    status: "completed",
  },
  {
    id: 3,
    type: "vendor_approved",
    message: "Celtic Strings Quartet approved and activated",
    timestamp: "6 hours ago",
    status: "approved",
  },
  {
    id: 4,
    type: "user_signup",
    message: "25 new customer registrations today",
    timestamp: "8 hours ago",
    status: "info",
  },
]

export default function AdminDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold font-serif">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform overview and management</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{dashboardStats.totalUsers.toLocaleString()}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500">+{dashboardStats.monthlyGrowth.users}%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Vendors</p>
                  <p className="text-2xl font-bold">{dashboardStats.totalVendors}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500">+{dashboardStats.monthlyGrowth.vendors}%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Store className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
                  <p className="text-2xl font-bold">{dashboardStats.totalBookings.toLocaleString()}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500">+{dashboardStats.monthlyGrowth.bookings}%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Platform Revenue</p>
                  <p className="text-2xl font-bold">£{dashboardStats.totalRevenue.toLocaleString()}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500">+{dashboardStats.monthlyGrowth.revenue}%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Pending Vendors</h4>
                    <p className="text-sm text-muted-foreground">{dashboardStats.pendingVendors} awaiting approval</p>
                  </div>
                </div>
                <Button size="sm">Review</Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Active Bookings</h4>
                    <p className="text-sm text-muted-foreground">{dashboardStats.activeBookings} in progress</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  View All
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Invite Vendors</h4>
                    <p className="text-sm text-muted-foreground">Grow the platform</p>
                  </div>
                </div>
                <Button size="sm">Invite</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Growth Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#06B6D4" strokeWidth={2} name="Users" />
                  <Line type="monotone" dataKey="vendors" stroke="#8B5CF6" strokeWidth={2} name="Vendors" />
                  <Line type="monotone" dataKey="bookings" stroke="#10B981" strokeWidth={2} name="Bookings" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Vendor Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Vendor Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={vendorCategories}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {vendorCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.status === "pending"
                          ? "bg-yellow-100"
                          : activity.status === "completed"
                            ? "bg-green-100"
                            : activity.status === "approved"
                              ? "bg-blue-100"
                              : "bg-gray-100"
                      }`}
                    >
                      {activity.status === "pending" ? (
                        <Clock className="w-4 h-4 text-yellow-600" />
                      ) : activity.status === "completed" ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : activity.status === "approved" ? (
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                    <Badge
                      variant="secondary"
                      className={
                        activity.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : activity.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : activity.status === "approved"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle>System Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Server Uptime</span>
                  <span className="text-sm text-muted-foreground">99.9%</span>
                </div>
                <Progress value={99.9} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Database Performance</span>
                  <span className="text-sm text-muted-foreground">95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Payment Success Rate</span>
                  <span className="text-sm text-muted-foreground">98.5%</span>
                </div>
                <Progress value={98.5} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">User Satisfaction</span>
                  <span className="text-sm text-muted-foreground">4.8/5</span>
                </div>
                <Progress value={96} className="h-2" />
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">All systems operational</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
