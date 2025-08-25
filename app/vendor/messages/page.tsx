"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Send, Search } from "lucide-react"
import { VendorLayout } from "@/components/vendor-layout"

// Mock messages data
const mockConversations = [
  {
    id: "1",
    customerName: "Emma Thompson",
    customerAvatar: "/diverse-woman-portrait.png",
    lastMessage: "Hi! I'm interested in your wedding photography package for June 2024. Could we discuss pricing?",
    timestamp: "2 hours ago",
    unread: true,
    service: "Wedding Photography",
    messages: [
      {
        id: "1",
        sender: "customer",
        content: "Hi! I'm interested in your wedding photography package for June 2024. Could we discuss pricing?",
        timestamp: "2 hours ago",
      },
    ],
  },
  {
    id: "2",
    customerName: "James Wilson",
    customerAvatar: "/thoughtful-man.png",
    lastMessage: "Thank you so much for the beautiful photos! We absolutely love them.",
    timestamp: "1 day ago",
    unread: false,
    service: "Engagement Session",
    messages: [
      {
        id: "1",
        sender: "customer",
        content: "Hi Sarah, we're looking for an engagement photographer for next month. Are you available?",
        timestamp: "3 days ago",
      },
      {
        id: "2",
        sender: "vendor",
        content:
          "Hi James! Yes, I have availability next month. I'd love to capture your engagement photos. When were you thinking?",
        timestamp: "3 days ago",
      },
      {
        id: "3",
        sender: "customer",
        content: "Thank you so much for the beautiful photos! We absolutely love them.",
        timestamp: "1 day ago",
      },
    ],
  },
  {
    id: "3",
    customerName: "Sophie Chen",
    customerAvatar: "/asian-woman.png",
    lastMessage: "Perfect! I'll send over the contract details shortly.",
    timestamp: "3 days ago",
    unread: false,
    service: "Wedding Photography",
    messages: [
      {
        id: "1",
        sender: "customer",
        content: "Hi! I saw your portfolio and I'm interested in booking you for my wedding in September.",
        timestamp: "4 days ago",
      },
      {
        id: "2",
        sender: "vendor",
        content:
          "Hi Sophie! Thank you for reaching out. I'd be delighted to photograph your wedding. Let's discuss the details!",
        timestamp: "4 days ago",
      },
      {
        id: "3",
        sender: "vendor",
        content: "Perfect! I'll send over the contract details shortly.",
        timestamp: "3 days ago",
      },
    ],
  },
]

export default function VendorMessagesPage() {
  const [conversations, setConversations] = useState(mockConversations)
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: Date.now().toString(),
      sender: "vendor" as const,
      content: newMessage,
      timestamp: "Just now",
    }

    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, message],
      lastMessage: newMessage,
      timestamp: "Just now",
    })

    setConversations(
      conversations.map((conv) =>
        conv.id === selectedConversation.id ? { ...conv, lastMessage: newMessage, timestamp: "Just now" } : conv,
      ),
    )

    setNewMessage("")
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.service.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <VendorLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold font-serif">Messages</h1>
          <p className="text-muted-foreground">Communicate with your customers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Conversations</span>
                </CardTitle>
                <Badge variant="secondary">{conversations.filter((c) => c.unread).length} unread</Badge>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors ${
                      selectedConversation.id === conversation.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage
                          src={conversation.customerAvatar || "/placeholder.svg"}
                          alt={conversation.customerName}
                        />
                        <AvatarFallback>
                          {conversation.customerName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium truncate">{conversation.customerName}</h4>
                          {conversation.unread && <div className="w-2 h-2 bg-primary rounded-full" />}
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">{conversation.service}</p>
                        <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                        <p className="text-xs text-muted-foreground mt-1">{conversation.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-2 flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage
                    src={selectedConversation.customerAvatar || "/placeholder.svg"}
                    alt={selectedConversation.customerName}
                  />
                  <AvatarFallback>
                    {selectedConversation.customerName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{selectedConversation.customerName}</h3>
                  <p className="text-sm text-muted-foreground">{selectedConversation.service}</p>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "vendor" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-lg ${
                        message.sender === "vendor" ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === "vendor" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex items-end space-x-2">
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 min-h-[60px] resize-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </VendorLayout>
  )
}
