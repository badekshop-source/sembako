"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export function SimpleModal({
  isOpen,
  onClose,
  title,
  children,
  className,
}: {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  className?: string
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
      />
      {/* Modal */}
      <div
        className={cn(
          "relative z-[10000] w-full max-w-md p-6",
          className
        )}
      >
        <div className="bg-background border rounded-xl shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 id="modal-title" className="text-lg font-semibold">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors p-1 hover:bg-accent rounded-md"
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Tutup</span>
            </button>
          </div>
          {/* Content */}
          <div>{children}</div>
        </div>
      </div>
    </div>
  )
}
