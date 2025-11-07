'use client'

import { useEffect, useState } from 'react'

interface InteractiveMapProps {
  className?: string
}

export function InteractiveMap({ className }: InteractiveMapProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className={`relative ${className}`}>
        <div className="relative bg-gradient-to-br from-card to-card/80 rounded-3xl p-6 border border-border shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">📍</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground">CoreFit Location</h4>
                <p className="text-sm text-muted-foreground">123 Fitness Street, Downtown</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl h-64 border border-border/50 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-3">🗺️</div>
              <p className="text-foreground font-medium">Loading Map...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {/* Decorative elements */}
      <div className="absolute -top-2 -right-2 w-16 h-16 bg-primary/10 rounded-full blur-lg animate-pulse z-10"></div>
      <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-accent/10 rounded-full blur-lg animate-pulse z-10" style={{animationDelay: '1s'}}></div>
      
      <div className="relative bg-gradient-to-br from-card to-card/80 rounded-3xl p-6 border border-border shadow-2xl overflow-hidden">
        {/* Map Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">📍</span>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground">CoreFit Location</h4>
              <p className="text-sm text-muted-foreground">123 Fitness Street, Toronto</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => window.open('https://maps.google.com/?q=123+Fitness+Street+Toronto', '_blank')}
              className="w-8 h-8 bg-background/50 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors duration-300 group"
            >
              <span className="text-sm group-hover:scale-110 transition-transform duration-300">🔍</span>
            </button>
            <button 
              onClick={() => window.open('https://maps.google.com/?q=123+Fitness+Street+Toronto', '_blank')}
              className="w-8 h-8 bg-background/50 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors duration-300 group"
            >
              <span className="text-sm group-hover:scale-110 transition-transform duration-300">📍</span>
            </button>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl h-80 border border-border/50 overflow-hidden group">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.9!2d-79.3832!3d43.6532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s123%20Fitness%20Street%2C%20Toronto%2C%20ON!5e0!3m2!1sen!2sca!4v1234567890123!5m2!1sen!2sca&q=123+Fitness+Street+Toronto+ON&t=m&z=16"
            width="100%"
            height="100%"
            style={{ 
              border: 0, 
              borderRadius: '12px',
              filter: 'contrast(1.1) saturate(1.2) brightness(1.05)',
              imageRendering: 'high-quality'
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl"
            title="CoreFit Gym Location"
          ></iframe>

          {/* High Quality Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-md rounded-xl px-4 py-3 border border-border/60 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                <p className="text-sm font-semibold text-foreground">CoreFit Gym</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Premium Fitness Center</p>
            </div>

            <div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-md rounded-xl px-4 py-3 border border-border/60 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-xs font-medium text-foreground">Live Location</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Click to interact</p>
            </div>
          </div>

          {/* Enhanced Hover Effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
          
          {/* Quality Enhancement Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-30 pointer-events-none"></div>
        </div>

        {/* Enhanced Map Controls */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-3">
            <button 
              onClick={() => window.open('https://maps.google.com/directions?destination=123+Fitness+Street+Toronto', '_blank')}
              className="px-6 py-3 bg-gradient-to-r from-primary/10 to-primary/20 text-primary rounded-xl text-sm font-semibold hover:from-primary/20 hover:to-primary/30 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="text-lg">🚗</span>
              <span>Get Directions</span>
            </button>
            <button 
              onClick={() => window.open('https://maps.google.com/directions?destination=123+Fitness+Street+Toronto&mode=walking', '_blank')}
              className="px-6 py-3 bg-gradient-to-r from-accent/10 to-accent/20 text-accent rounded-xl text-sm font-semibold hover:from-accent/20 hover:to-accent/30 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span className="text-lg">🚶</span>
              <span>Walking Route</span>
            </button>
          </div>
          <div className="flex items-center gap-3 bg-background/80 backdrop-blur-sm rounded-xl px-4 py-2 border border-border/50 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-foreground">Open Now</span>
            </div>
            <div className="w-px h-4 bg-border"></div>
            <span className="text-xs text-muted-foreground">24/7 Access</span>
          </div>
        </div>
      </div>
    </div>
  )
}
