"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Eye,
  Edit,
  Ban,
  UserCheck,
} from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"

// Mock customers data
const mockCustomers = [
  {
    id: "1",
    name: "Emma Thompson",
    email: "emma@example.com",
    phone: "+44 7700 900123",
    location: "Edinburgh, Scotland",
    status: "active",
    joinDate: "2024-01-15",
    totalBookings: 3,
    totalSpent: 4200,
    lastBooking: "2024-05-20",
    avatar: "/diverse-woman-portrait.png",
    verified: true,
  },
  {
    id: "2",
    name: "James Wilson",
    email: "james@example.com",
    phone: "+44 7700 900124",
    location: "Glasgow, Scotland",
    status: "active",
    joinDate: "2024-02-10",
    totalBookings: 1,
    totalSpent: 800,
    lastBooking: "2024-04-12",
    avatar: "/thoughtful-man.png",
    verified: true,
  },
  {
    id: "3",
    name: "Sophie Chen",
    email: "sophie@example.com",
    phone: "+44 7700 900125",
    location: "London, England",
    status: "active",
    joinDate: "2024-03-05",
    totalBookings: 2,
    totalSpent: 2800,
    lastBooking: "2024-06-01",
    avatar: "/asian-woman.png",
    verified: false,
  },
  {
    id: "4",
    name: "Michael Brown",
    email: "michael@example.com",
    phone: "+44 7700 900126",
    location: "Manchester, England",
    status: "suspended",
    joinDate: "2023-12-20",
    totalBookings: 0,
    totalSpent: 0,
    lastBooking: null,
    avatar: "/placeholder.svg",
    verified: false,
  },
]

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState(mockCustomers)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "suspended":
        return <XCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const handleStatusChange = (customerId: string, newStatus: string) => {
    setCustomers(
      customers.map((customer) => (customer.id === customerId ? { ...customer, status: newStatus } : customer)),
    )
  }

  const filterCustomers = (status?: string) => {
    let filtered = customers
    if (status) {
      filtered = filtered.filter((customer) => customer.status === status)
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (customer) =>
          customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          customer.location.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }
    return filtered
  }

  const CustomerCard = ({ customer }: { customer: any }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={customer.avatar || "/placeholder.svg"} alt={customer.name} />
              <AvatarFallback>
                {customer.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold">{customer.name}</h3>
                {customer.verified && <CheckCircle className="w-4 h-4 text-blue-500" />}
              </div>
              <p className="text-sm text-muted-foreground">{customer.email}</p>
              <Badge className={getStatusColor(customer.status)}>
                {getStatusIcon(customer.status)}
                <span className="ml-1 capitalize">{customer.status}</span>
              </Badge>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setSelectedCustomer(customer)}>
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {customer.status === "active" && (
                <DropdownMenuItem onClick={() => handleStatusChange(customer.id, "suspended")}>
                  <Ban className="mr-2 h-4 w-4" />
                  Suspend Account
                </DropdownMenuItem>
              )}
              {customer.status === "suspended" && (
                <DropdownMenuItem onClick={() => handleStatusChange(customer.id, "active")}>
                  <UserCheck className="mr-2 h-4 w-4" />
                  Reactivate Account
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{customer.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{customer.phone}</span>
          </div>
          {customer.lastBooking && (
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Last booking: {new Date(customer.lastBooking).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm">
            <span className="font-medium">{customer.totalBookings} bookings</span>
            <span className="font-medium">£{customer.totalSpent.toLocaleString()} spent</span>
          </div>
          <p className="text-xs text-muted-foreground">Joined {new Date(customer.joinDate).toLocaleDateString()}</p>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-serif">Customer Management</h1>
            <p className="text-muted-foreground">Manage customer accounts and profiles</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Customers</p>
                  <p className="text-2xl font-bold">{customers.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Customers</p>
                  <p className="text-2xl font-bold">{filterCustomers("active").length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
                  <p className="text-2xl font-bold">{customers.reduce((sum, c) => sum + c.totalBookings, 0)}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">
                    £{customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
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

        {/* Customers Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({customers.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({filterCustomers("active").length})</TabsTrigger>
            <TabsTrigger value="suspended">Suspended ({filterCustomers("suspended").length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterCustomers().map((customer) => (
                <CustomerCard key={customer.id} customer={customer} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterCustomers("active").map((customer) => (
                <CustomerCard key={customer.id} customer={customer} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="suspended" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterCustomers("suspended").map((customer) => (
                <CustomerCard key={customer.id} customer={customer} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Customer Details Dialog */}
        <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Customer Details</DialogTitle>
              <DialogDescription>Complete customer information and account management</DialogDescription>
            </DialogHeader>
            {selectedCustomer && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={selectedCustomer.avatar || "/placeholder.svg"} alt={selectedCustomer.name} />
                    <AvatarFallback>
                      {selectedCustomer.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedCustomer.name}</h3>
                    <p className="text-muted-foreground">{selectedCustomer.email}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge className={getStatusColor(selectedCustomer.status)}>
                        {getStatusIcon(selectedCustomer.status)}
                        <span className="ml-1 capitalize">{selectedCustomer.status}</span>
                      </Badge>
                      {selectedCustomer.verified && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedCustomer.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedCustomer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedCustomer.location}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Account Activity</h4>
                    <div className="space-y-2 text-sm">
                      <p>{selectedCustomer.totalBookings} total bookings</p>
                      <p>£{selectedCustomer.totalSpent.toLocaleString()} total spent</p>
                      {selectedCustomer.lastBooking && (
                        <p>Last booking: {new Date(selectedCustomer.lastBooking).toLocaleDateString()}</p>
                      )}
                      <p>Joined: {new Date(selectedCustomer.joinDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedCustomer(null)}>
                Close
              </Button>
              <Button>Edit Profile</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  )
}
