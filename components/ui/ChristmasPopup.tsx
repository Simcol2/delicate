'use client'

import { useState, useEffect, Suspense } from 'react'
import { X } from 'lucide-react'
import Image from 'next/image'

function ChristmasPopupContent() {
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const lastShown = localStorage.getItem('christmasPopupLastShown')
    const today = new Date().toDateString()
    if (lastShown === today) return
    const timer = setTimeout(() => {
      setIsVisible(true)
      localStorage.setItem('christmasPopupLastShown', today)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isVisible ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isVisible])

  const handleClose = () => {
    setIsVisible(false)
    localStorage.setItem('christmasPopupLastShown', new Date().toDateString())
  }

  if (!mounted || !isVisible) return null

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-[360px] max-h-[92vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        style={{ background: 'linear-gradient(170deg, #3D0A0A 0%, #6B1A1A 40%, #8B2A2A 70%, #C8963A 100%)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/30 text-white/80 hover:text-white hover:bg-black/50 transition-colors"
        >
          <X size={16} />
        </button>

        {/* Hero photo with gradient overlay */}
        <div className="relative w-full h-52 shrink-0 overflow-hidden">
          <Image
            src="/images/christmas-popup-tablescape.png"
            alt="Christmas tablescape by Delicate Flowers"
            fill
            className="object-cover"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          {/* gradient fades photo into the card below */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(61,10,10,0.15) 0%, rgba(61,10,10,0.0) 50%, rgba(61,10,10,0.95) 100%)'
            }}
          />

          {/* Brand name sits on the photo */}
          <div className="absolute bottom-3 left-0 right-0 text-center">
            <p className="font-sans text-[0.6rem] tracking-[0.3em] text-amber-300/90 uppercase">
              Delicate Flowers
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col items-center px-6 pb-6 pt-4 text-center gap-4">

          {/* Gold ornament divider */}
          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-px bg-amber-400/40" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-amber-400 shrink-0">
              <circle cx="12" cy="12" r="3" fill="currentColor" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5.64 5.64l2.83 2.83M15.54 15.54l2.83 2.83M5.64 18.36l2.83-2.83M15.54 8.46l2.83-2.83" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div className="flex-1 h-px bg-amber-400/40" />
          </div>

          {/* Headline */}
          <div>
            <p className="font-sans text-[0.6rem] tracking-[0.28em] text-amber-300/80 uppercase mb-1">
              Limited Availability
            </p>
            <h2
              className="font-display text-white leading-tight"
              style={{ fontSize: '1.6rem', textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}
            >
              A Very Merry<br />Tablescape
            </h2>
          </div>

          {/* Body copy */}
          <p className="font-serif text-white/75 text-sm leading-relaxed" style={{ fontStyle: 'italic' }}>
            Let us transform your holiday gathering into an unforgettable experience, beautifully curated down to every last detail.
          </p>

          {/* Small floral photo accent */}
          <div className="relative w-full h-28 rounded-lg overflow-hidden">
            <Image
              src="/images/christmas-popup-floral.png"
              alt="Holiday floral arrangement"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 rounded-lg" style={{ boxShadow: 'inset 0 0 0 1px rgba(200,150,58,0.3)' }} />
          </div>

          {/* Gold divider */}
          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-px bg-amber-400/40" />
            <span className="font-sans text-[0.5rem] tracking-[0.25em] text-amber-400/70 uppercase">Book your date</span>
            <div className="flex-1 h-px bg-amber-400/40" />
          </div>

          {/* CTA */}
          <a
            href="https://calendar.app.google/mEhKoq1ZgiX9uZUa8"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center py-3.5 rounded-sm font-sans text-xs tracking-[0.25em] uppercase font-semibold transition-all duration-300"
            style={{
              background: 'linear-gradient(90deg, #C8963A, #E8B84B, #C8963A)',
              color: '#3D0A0A',
              boxShadow: '0 4px 20px rgba(200,150,58,0.4)',
            }}
          >
            Book Now
          </a>

          <p className="font-sans text-white/40 text-[0.6rem] tracking-widest uppercase">
            www.delicateflowers.co
          </p>
        </div>
      </div>
    </div>
  )
}

export default function ChristmasPopup() {
  return (
    <Suspense fallback={null}>
      <ChristmasPopupContent />
    </Suspense>
  )
}
