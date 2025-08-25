import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, MapPin, Star, Clock, Shield } from "lucide-react"
import Link from "next/link"

interface Vendor {
  id: string
  name: string
  category: string
  location: string
  rating: number
  reviews: number
  priceRange: string
  priceFrom: number
  image: string
  verified: boolean
  responseTime: string
  availability: string[]
  tags: string[]
}

interface VendorCardProps {
  vendor: Vendor
}

export function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Card data-testid="vendor-card" className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="aspect-video bg-muted relative">
        <img
          src={vendor.image || "/placeholder.svg"}
          alt={vendor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Button
          size="sm"
          variant="secondary"
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className="w-4 h-4" />
        </Button>
        {vendor.verified && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            <Shield className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <Link href={`/vendors/${vendor.id}`}>
              <h4 className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer">
                {vendor.name}
              </h4>
            </Link>
            <p className="text-sm text-muted-foreground">{vendor.category}</p>
          </div>
          <Badge variant="outline" className="text-xs font-medium">
            {vendor.priceRange}
          </Badge>
        </div>

        <div className="flex items-center space-x-2 mb-3">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{vendor.location}</span>
        </div>

        <div className="flex items-center space-x-2 mb-3">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{vendor.responseTime}</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {vendor.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="text-sm font-medium">{vendor.rating}</span>
            <span className="text-sm text-muted-foreground">({vendor.reviews})</span>
          </div>
          <Link href={`/vendors/${vendor.id}`}>
            <Button size="sm">View Details</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
