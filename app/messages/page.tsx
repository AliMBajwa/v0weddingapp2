"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Search, Send, Phone, Video, MoreVertical, Paperclip, Smile, Star, MapPin } from "lucide-react"

// Mock conversations data
const conversations = [
  {
    id: 1,
    vendorName: "Highland Photography",
    vendorAvatar: "/vendor-avatar.png",
    vendorRating: 4.9,
    vendorLocation: "Edinburgh",
    lastMessage: "I'd be happy to discuss your wedding photography needs. When is your big day?",
    timestamp: "2 hours ago",
    unread: 2,
    status: "online",
    bookingRef: "BK-2024-001234",
  },
  {
    id: 2,
    vendorName: "Celtic Catering Co.",
    vendorAvatar: "/vendor-avatar.png",
    vendorRating: 4.8,
    vendorLocation: "Glasgow",
    lastMessage: "Perfect! I'll prepare a custom menu proposal for 150 guests.",
    timestamp: "1 day ago",
    unread: 0,
    status: "offline",
    bookingRef: "BK-2024-001235",
  },
  {
    id: 3,
    vendorName: "Thistle Flowers",
    vendorAvatar: "/vendor-avatar.png",
    vendorRating: 4.7,
    vendorLocation: "Stirling",
    lastMessage: "Thank you for your inquiry! I have availability for your date.",
    timestamp: "3 days ago",
    unread: 1,
    status: "online",
    bookingRef: null,
  },
]

const messages = [
  {
    id: 1,
    senderId: "customer",
    senderName: "You",
    content:
      "Hi! I'm interested in your photography services for my wedding on June 15th, 2024. Could you tell me more about your packages?",
    timestamp: "10:30 AM",
    type: "text",
  },
  {
    id: 2,
    senderId: "vendor",
    senderName: "Highland Photography",
    content:
      "Hello! Congratulations on your upcoming wedding! I'd be delighted to capture your special day. I have several packages available, ranging from £1,200 to £2,500.",
    timestamp: "10:45 AM",
    type: "text",
  },
  {
    id: 3,
    senderId: "vendor",
    senderName: "Highland Photography",
    content:
      "My premium package includes 8 hours of coverage, engagement session, online gallery, and 50 edited high-resolution photos. Would you like to schedule a call to discuss your vision?",
    timestamp: "10:46 AM",
    type: "text",
  },
  {
    id: 4,
    senderId: "customer",
    senderName: "You",
    content: "That sounds perfect! Yes, I'd love to schedule a call. I'm available this week after 6 PM or weekends.",
    timestamp: "11:15 AM",
    type: "text",
  },
  {
    id: 5,
    senderId: "vendor",
    senderName: "Highland Photography",
    content: "I'd be happy to discuss your wedding photography needs. When is your big day?",
    timestamp: "2 hours ago",
    type: "text",
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = conversations.filter((conv) =>
    conv.vendorName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      console.log("[v0] Sending message:", newMessage)
      setNewMessage("")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold font-serif">Messages</h1>
          <p className="text-muted-foreground">Communicate with your vendors</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <div className="space-y-1">
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors ${
                        selectedConversation.id === conversation.id ? "bg-muted" : ""
                      }`}
                      onClick={() => setSelectedConversation(conversation)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={conversation.vendorAvatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {conversation.vendorName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.status === "online" && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium truncate">{conversation.vendorName}</h4>
                            <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                          </div>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">{conversation.vendorRating}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{conversation.vendorLocation}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                          <div className="flex items-center justify-between mt-2">
                            {conversation.bookingRef && (
                              <Badge variant="secondary" className="text-xs">
                                {conversation.bookingRef}
                              </Badge>
                            )}
                            {conversation.unread > 0 && (
                              <Badge className="bg-primary text-primary-foreground text-xs">
                                {conversation.unread}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Interface */}
          <Card className="lg:col-span-2 flex flex-col">
            {/* Chat Header */}
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedConversation.vendorAvatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {selectedConversation.vendorName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {selectedConversation.status === "online" && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium">{selectedConversation.vendorName}</h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{selectedConversation.status === "online" ? "Online" : "Offline"}</span>
                      {selectedConversation.bookingRef && (
                        <>
                          <span>•</span>
                          <span>{selectedConversation.bookingRef}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <Separator />

            {/* Messages */}
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-[400px] p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === "customer" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          message.senderId === "customer" ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.senderId === "customer" ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>

            <Separator />

            {/* Message Input */}
            <CardContent className="p-4">
              <div className="flex items-end space-x-2">
                <Button size="sm" variant="outline">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="min-h-[60px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                </div>
                <Button size="sm" variant="outline">
                  <Smile className="w-4 h-4" />
                </Button>
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
