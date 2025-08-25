"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { Plus, Edit, Trash2, Camera, Clock, DollarSign } from "lucide-react"
import { VendorLayout } from "@/components/vendor-layout"

// Mock services data
const mockServices = [
  {
    id: "1",
    name: "Full Day Wedding Photography",
    description: "Complete wedding day coverage from preparation to reception",
    price: "£1,200 - £2,500",
    duration: "8-12 hours",
    active: true,
    category: "Wedding Photography",
    features: ["High-resolution images", "Online gallery", "USB with all photos", "Print release"],
  },
  {
    id: "2",
    name: "Engagement Session",
    description: "Romantic couple photography session at your chosen location",
    price: "£300 - £500",
    duration: "1-2 hours",
    active: true,
    category: "Portrait Photography",
    features: ["50+ edited photos", "Online gallery", "Print release"],
  },
  {
    id: "3",
    name: "Bridal Portrait Session",
    description: "Individual bridal portraits in studio or outdoor setting",
    price: "£200 - £400",
    duration: "1 hour",
    active: true,
    category: "Portrait Photography",
    features: ["25+ edited photos", "Hair & makeup consultation", "Wardrobe guidance"],
  },
  {
    id: "4",
    name: "Corporate Event Photography",
    description: "Professional coverage of corporate events and conferences",
    price: "£500 - £1,000",
    duration: "4-8 hours",
    active: false,
    category: "Event Photography",
    features: ["Same-day preview", "Professional editing", "Commercial license"],
  },
]

export default function VendorServicesPage() {
  const [services, setServices] = useState(mockServices)
  const [isAddingService, setIsAddingService] = useState(false)
  const [editingService, setEditingService] = useState<any>(null)
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    price: "",
    duration: "",
    category: "",
    features: [""],
    active: true,
  })

  const handleAddService = () => {
    const service = {
      id: Date.now().toString(),
      ...newService,
      features: newService.features.filter((f) => f.trim() !== ""),
    }
    setServices([...services, service])
    setNewService({
      name: "",
      description: "",
      price: "",
      duration: "",
      category: "",
      features: [""],
      active: true,
    })
    setIsAddingService(false)
  }

  const handleEditService = (service: any) => {
    setEditingService(service)
  }

  const handleUpdateService = () => {
    setServices(services.map((s) => (s.id === editingService.id ? editingService : s)))
    setEditingService(null)
  }

  const handleDeleteService = (serviceId: string) => {
    setServices(services.filter((s) => s.id !== serviceId))
  }

  const handleToggleActive = (serviceId: string) => {
    setServices(services.map((s) => (s.id === serviceId ? { ...s, active: !s.active } : s)))
  }

  const addFeature = (serviceData: any, setServiceData: any) => {
    setServiceData({ ...serviceData, features: [...serviceData.features, ""] })
  }

  const updateFeature = (index: number, value: string, serviceData: any, setServiceData: any) => {
    const newFeatures = [...serviceData.features]
    newFeatures[index] = value
    setServiceData({ ...serviceData, features: newFeatures })
  }

  const removeFeature = (index: number, serviceData: any, setServiceData: any) => {
    const newFeatures = serviceData.features.filter((_: any, i: number) => i !== index)
    setServiceData({ ...serviceData, features: newFeatures })
  }

  return (
    <VendorLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-serif">Services</h1>
            <p className="text-muted-foreground">Manage your service offerings and pricing</p>
          </div>
          <Dialog open={isAddingService} onOpenChange={setIsAddingService}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Service
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Service</DialogTitle>
                <DialogDescription>Create a new service offering for your customers</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Service Name</Label>
                    <Input
                      id="name"
                      value={newService.name}
                      onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                      placeholder="e.g., Wedding Photography"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={newService.category}
                      onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                      placeholder="e.g., Wedding Photography"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newService.description}
                    onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                    placeholder="Describe your service..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price Range</Label>
                    <Input
                      id="price"
                      value={newService.price}
                      onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                      placeholder="e.g., £500 - £1,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={newService.duration}
                      onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                      placeholder="e.g., 2-4 hours"
                    />
                  </div>
                </div>

                <div>
                  <Label>Features Included</Label>
                  <div className="space-y-2 mt-2">
                    {newService.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Input
                          value={feature}
                          onChange={(e) => updateFeature(index, e.target.value, newService, setNewService)}
                          placeholder="Enter a feature..."
                        />
                        {newService.features.length > 1 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeFeature(index, newService, setNewService)}
                            className="bg-transparent"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addFeature(newService, setNewService)}
                      className="bg-transparent"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Feature
                    </Button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="active"
                    checked={newService.active}
                    onCheckedChange={(checked) => setNewService({ ...newService, active: checked })}
                  />
                  <Label htmlFor="active">Active (visible to customers)</Label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddingService(false)} className="bg-transparent">
                  Cancel
                </Button>
                <Button onClick={handleAddService}>Add Service</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service) => (
            <Card key={service.id} className={`${!service.active ? "opacity-60" : ""}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <span>{service.name}</span>
                      {!service.active && <Badge variant="secondary">Inactive</Badge>}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{service.category}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch checked={service.active} onCheckedChange={() => handleToggleActive(service.id)} size="sm" />
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => handleEditService(service)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Edit Service</DialogTitle>
                          <DialogDescription>Update your service details</DialogDescription>
                        </DialogHeader>
                        {editingService && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="edit-name">Service Name</Label>
                                <Input
                                  id="edit-name"
                                  value={editingService.name}
                                  onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                                />
                              </div>
                              <div>
                                <Label htmlFor="edit-category">Category</Label>
                                <Input
                                  id="edit-category"
                                  value={editingService.category}
                                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                                />
                              </div>
                            </div>

                            <div>
                              <Label htmlFor="edit-description">Description</Label>
                              <Textarea
                                id="edit-description"
                                value={editingService.description}
                                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="edit-price">Price Range</Label>
                                <Input
                                  id="edit-price"
                                  value={editingService.price}
                                  onChange={(e) => setEditingService({ ...editingService, price: e.target.value })}
                                />
                              </div>
                              <div>
                                <Label htmlFor="edit-duration">Duration</Label>
                                <Input
                                  id="edit-duration"
                                  value={editingService.duration}
                                  onChange={(e) => setEditingService({ ...editingService, duration: e.target.value })}
                                />
                              </div>
                            </div>

                            <div>
                              <Label>Features Included</Label>
                              <div className="space-y-2 mt-2">
                                {editingService.features.map((feature: string, index: number) => (
                                  <div key={index} className="flex items-center space-x-2">
                                    <Input
                                      value={feature}
                                      onChange={(e) =>
                                        updateFeature(index, e.target.value, editingService, setEditingService)
                                      }
                                    />
                                    {editingService.features.length > 1 && (
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeFeature(index, editingService, setEditingService)}
                                        className="bg-transparent"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </Button>
                                    )}
                                  </div>
                                ))}
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => addFeature(editingService, setEditingService)}
                                  className="bg-transparent"
                                >
                                  <Plus className="w-4 h-4 mr-2" />
                                  Add Feature
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setEditingService(null)} className="bg-transparent">
                            Cancel
                          </Button>
                          <Button onClick={handleUpdateService}>Update Service</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteService(service.id)}
                      className="text-destructive hover:text-destructive bg-transparent"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{service.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{service.price}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{service.duration}</span>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-2">Features Included:</h5>
                  <ul className="space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {services.length === 0 && (
          <div className="text-center py-12">
            <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No services yet</h3>
            <p className="text-muted-foreground mb-4">Add your first service to start receiving bookings</p>
            <Button onClick={() => setIsAddingService(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Service
            </Button>
          </div>
        )}
      </div>
    </VendorLayout>
  )
}
