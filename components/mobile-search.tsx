"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Search, MapPin, Star, X, SlidersHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileSearchProps {
  onSearch: (query: string, filters: any) => void
  className?: string
}

const categories = ["Photography", "Catering", "Music", "Flowers", "Venues", "Makeup", "Decoration"]

const locations = ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Stirling", "Perth", "Inverness"]

export function MobileSearch({ onSearch, className }: MobileSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [priceRange, setPriceRange] = useState("")
  const [rating, setRating] = useState("")

  const handleSearch = () => {
    onSearch(searchQuery, {
      category: selectedCategory,
      location: selectedLocation,
      priceRange,
      rating,
    })
  }

  const clearFilters = () => {
    setSelectedCategory("")
    setSelectedLocation("")
    setPriceRange("")
    setRating("")
  }

  const activeFiltersCount = [selectedCategory, selectedLocation, priceRange, rating].filter(Boolean).length

  return (
    <div className={cn("space-y-4", className)}>
      {/* Search Bar */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search vendors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 h-12 text-base"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="h-12 px-3 relative bg-transparent"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeFiltersCount > 0 && (
            <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs flex items-center justify-center">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Quick Categories */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.slice(0, 4).map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            className="whitespace-nowrap"
            onClick={() => setSelectedCategory(selectedCategory === category ? "" : category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Filters</h3>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-sm font-medium mb-2">Category</h4>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    className="justify-start"
                    onClick={() => setSelectedCategory(selectedCategory === category ? "" : category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Location</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {locations.map((location) => (
                  <Button
                    key={location}
                    variant={selectedLocation === location ? "default" : "outline"}
                    size="sm"
                    className="justify-start"
                    onClick={() => setSelectedLocation(selectedLocation === location ? "" : location)}
                  >
                    {location}
                  </Button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-sm font-medium mb-2">Price Range</h4>
              <div className="grid grid-cols-2 gap-2">
                {["£0-500", "£500-1000", "£1000-2000", "£2000+"].map((range) => (
                  <Button
                    key={range}
                    variant={priceRange === range ? "default" : "outline"}
                    size="sm"
                    className="justify-start"
                    onClick={() => setPriceRange(priceRange === range ? "" : range)}
                  >
                    {range}
                  </Button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>Minimum Rating</span>
              </h4>
              <div className="flex space-x-2">
                {["4.0+", "4.5+", "4.8+"].map((rate) => (
                  <Button
                    key={rate}
                    variant={rating === rate ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRating(rating === rate ? "" : rate)}
                  >
                    {rate}
                  </Button>
                ))}
              </div>
            </div>

            <Button onClick={handleSearch} className="w-full">
              Apply Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
