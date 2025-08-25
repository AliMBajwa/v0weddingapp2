"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface SwipeCardProps {
  children: React.ReactNode
  onSwipeLeft?: () => void
  onSwipeRight?: () => void
  className?: string
}

export function SwipeCard({ children, onSwipeLeft, onSwipeRight, className }: SwipeCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)
  const startX = useRef(0)

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    startX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return

    const currentX = e.touches[0].clientX
    const offset = currentX - startX.current
    setDragOffset(offset)
  }

  const handleTouchEnd = () => {
    if (!isDragging) return

    const threshold = 100

    if (dragOffset > threshold && onSwipeRight) {
      onSwipeRight()
    } else if (dragOffset < -threshold && onSwipeLeft) {
      onSwipeLeft()
    }

    setIsDragging(false)
    setDragOffset(0)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    startX.current = e.clientX
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return

    const offset = e.clientX - startX.current
    setDragOffset(offset)
  }

  const handleMouseUp = () => {
    if (!isDragging) return

    const threshold = 100

    if (dragOffset > threshold && onSwipeRight) {
      onSwipeRight()
    } else if (dragOffset < -threshold && onSwipeLeft) {
      onSwipeLeft()
    }

    setIsDragging(false)
    setDragOffset(0)
  }

  return (
    <Card
      ref={cardRef}
      className={cn(
        "transition-transform duration-200 cursor-grab active:cursor-grabbing",
        isDragging && "select-none",
        className,
      )}
      style={{
        transform: `translateX(${dragOffset}px)`,
        opacity: isDragging ? 0.8 : 1,
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {children}
    </Card>
  )
}
