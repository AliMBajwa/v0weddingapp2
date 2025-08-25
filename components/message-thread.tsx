"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Paperclip, Calendar, MapPin } from "lucide-react"

interface Message {
  id: number
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: string
  type: "text" | "booking" | "system"
  bookingData?: {
    service: string
    date: string
    location: string
    price: number
  }
}

interface MessageThreadProps {
  messages: Message[]
  currentUserId: string
  onSendMessage: (content: string) => void
}

export function MessageThread({ messages, currentUserId, onSendMessage }: MessageThreadProps) {
  const [newMessage, setNewMessage] = useState("")

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage)
      setNewMessage("")
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id}>
              {message.type === "system" ? (
                <div className="flex justify-center">
                  <Badge variant="secondary" className="text-xs">
                    {message.content}
                  </Badge>
                </div>
              ) : message.type === "booking" ? (
                <div className="flex justify-center">
                  <Card className="max-w-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="font-medium">Booking Request</span>
                      </div>
                      {message.bookingData && (
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Service:</span> {message.bookingData.service}
                          </div>
                          <div>
                            <span className="font-medium">Date:</span> {message.bookingData.date}
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{message.bookingData.location}</span>
                          </div>
                          <div>
                            <span className="font-medium">Price:</span> £{message.bookingData.price}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className={`flex ${message.senderId === currentUserId ? "justify-end" : "justify-start"}`}>
                  <div className="flex items-start space-x-2 max-w-[70%]">
                    {message.senderId !== currentUserId && (
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={message.senderAvatar || "/placeholder.svg"} />
                        <AvatarFallback>{message.senderName[0]}</AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={`rounded-lg p-3 ${
                        message.senderId === currentUserId ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.senderId === currentUserId ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t">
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
          <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
