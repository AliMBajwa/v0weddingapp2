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
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  UserPlus,
  Eye,
  Edit,
  Trash2,
} from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"

// Mock vendors data
const mockVendors = [
  {
    id: "1",
    name: "Elegant Moments Photography",
    owner: "Sarah Johnson",
    email: "sarah@elegantmoments.co.uk",
    phone: "+44 7700 900123",
    location: "Edinburgh, Scotland",
    category: "Photography",
    status: "active",
    rating: 4.9,
    reviewCount: 127,
    joinDate: "2023-01-15",
    totalBookings: 245,
    avatar: "/vendor-avatar.png",
    verified: true,
  },
  {
    id: "2",
    name: "Highland Catering Co.",
    owner: "James MacLeod",
    email: "james@highlandcatering.co.uk",
    phone: "+44 7700 900124",
    location: "Glasgow, Scotland",
    category: "Catering",
    status: "pending",
    rating: 0,
    reviewCount: 0,
    joinDate: "2024-05-20",
    totalBookings: 0,
    avatar: "/diverse-chef-preparing-food.png",
    verified: false,
  },
  {
    id: "3",
    name: "Celtic Strings Quartet",
    owner: "Fiona Campbell",
    email: "fiona@celticstrings.co.uk",
    phone: "+44 7700 900125",
    location: "Stirling, Scotland",
    category: "Music",
    status: "active",
    rating: 4.8,
    reviewCount: 89,
    joinDate: "2023-06-10",
    totalBookings: 156,
    avatar: "/diverse-musician-ensemble.png",
    verified: true,
  },
  {
    id: "4",
    name: "Blooming Beautiful Florists",
    owner: "Emma Wilson",
    email: "emma@bloomingbeautiful.co.uk",
    phone: "+44 7700 900126",
    location: "Perth, Scotland",
    category: "Flowers",
    status: "suspended",
    rating: 4.6,
    reviewCount: 67,
    joinDate: "2023-03-22",
    totalBookings: 98,
    avatar: "/florist-shop.png",
    verified: true,
  },
]

export default function AdminVendorsPage() {
  const [vendors, setVendors] = useState(mockVendors)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedVendor, setSelectedVendor] = useState<any>(null)
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false)
  const [inviteForm, setInviteForm] = useState({
    name: "",
    email: "",
    category: "",
    message: "",
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      case "suspended":
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const handleStatusChange = (vendorId: string, newStatus: string) => {
    setVendors(vendors.map((vendor) => (vendor.id === vendorId ? { ...vendor, status: newStatus } : vendor)))
  }

  const handleInviteVendor = () => {
    // Handle vendor invitation
    console.log("Inviting vendor:", inviteForm)
    setInviteDialogOpen(false)
    setInviteForm({ name: "", email: "", category: "", message: "" })
  }

  const filterVendors = (status?: string) => {
    let filtered = vendors
    if (status) {
      filtered = filtered.filter((vendor) => vendor.status === status)
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (vendor) =>
          vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          vendor.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
          vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          vendor.location.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }
    return filtered
  }

  const VendorCard = ({ vendor }: { vendor: any }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={vendor.avatar || "/placeholder.svg"} alt={vendor.name} />
              <AvatarFallback>
                {vendor.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold">{vendor.name}</h3>
                {vendor.verified && <CheckCircle className="w-4 h-4 text-blue-500" />}
              </div>
              <p className="text-sm text-muted-foreground">by {vendor.owner}</p>
              <div className="flex items-center space-x-4 mt-1">
                <Badge variant="secondary">{vendor.category}</Badge>
                <Badge className={getStatusColor(vendor.status)}>
                  {getStatusIcon(vendor.status)}
                  <span className="ml-1 capitalize">{vendor.status}</span>
                </Badge>
              </div>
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
              <DropdownMenuItem onClick={() => setSelectedVendor(vendor)}>
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {vendor.status === "pending" && (
                <>
                  <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, "active")}>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, "suspended")}>
                    <XCircle className="mr-2 h-4 w-4" />
                    Reject
                  </DropdownMenuItem>
                </>
              )}
              {vendor.status === "active" && (
                <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, "suspended")}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Suspend
                </DropdownMenuItem>
              )}
              {vendor.status === "suspended" && (
                <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, "active")}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Reactivate
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{vendor.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Mail className="w-4 h-4" />
            <span>{vendor.email}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{vendor.phone}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm">
            {vendor.rating > 0 && (
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{vendor.rating}</span>
                <span className="text-muted-foreground">({vendor.reviewCount})</span>
              </div>
            )}
            <span className="text-muted-foreground">{vendor.totalBookings} bookings</span>
          </div>
          <p className="text-xs text-muted-foreground">Joined {new Date(vendor.joinDate).toLocaleDateString()}</p>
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
            <h1 className="text-3xl font-bold font-serif">Vendor Management</h1>
            <p className="text-muted-foreground">Manage vendor applications and profiles</p>
          </div>
          <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Invite Vendor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite New Vendor</DialogTitle>
                <DialogDescription>Send an invitation to join the platform</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Business Name</Label>
                    <Input
                      id="name"
                      value={inviteForm.name}
                      onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
                      placeholder="e.g., Elegant Photography"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={inviteForm.email}
                      onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                      placeholder="vendor@example.com"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={inviteForm.category}
                    onChange={(e) => setInviteForm({ ...inviteForm, category: e.target.value })}
                    placeholder="e.g., Photography, Catering, Music"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Personal Message (Optional)</Label>
                  <Textarea
                    id="message"
                    value={inviteForm.message}
                    onChange={(e) => setInviteForm({ ...inviteForm, message: e.target.value })}
                    placeholder="Add a personal message to the invitation..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setInviteDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleInviteVendor}>Send Invitation</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search vendors..."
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

        {/* Vendors Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All ({vendors.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({filterVendors("pending").length})</TabsTrigger>
            <TabsTrigger value="active">Active ({filterVendors("active").length})</TabsTrigger>
            <TabsTrigger value="suspended">Suspended ({filterVendors("suspended").length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterVendors().map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterVendors("pending").map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterVendors("active").map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="suspended" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterVendors("suspended").map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Vendor Details Dialog */}
        <Dialog open={!!selectedVendor} onOpenChange={() => setSelectedVendor(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Vendor Details</DialogTitle>
              <DialogDescription>Complete vendor information and management options</DialogDescription>
            </DialogHeader>
            {selectedVendor && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={selectedVendor.avatar || "/placeholder.svg"} alt={selectedVendor.name} />
                    <AvatarFallback>
                      {selectedVendor.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedVendor.name}</h3>
                    <p className="text-muted-foreground">by {selectedVendor.owner}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge variant="secondary">{selectedVendor.category}</Badge>
                      <Badge className={getStatusColor(selectedVendor.status)}>
                        {getStatusIcon(selectedVendor.status)}
                        <span className="ml-1 capitalize">{selectedVendor.status}</span>
                      </Badge>
                      {selectedVendor.verified && (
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
                        <span>{selectedVendor.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedVendor.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedVendor.location}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Performance</h4>
                    <div className="space-y-2 text-sm">
                      {selectedVendor.rating > 0 && (
                        <div className="flex items-center space-x-2">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>
                            {selectedVendor.rating} ({selectedVendor.reviewCount} reviews)
                          </span>
                        </div>
                      )}
                      <p>{selectedVendor.totalBookings} total bookings</p>
                      <p>Joined {new Date(selectedVendor.joinDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedVendor(null)}>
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
