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
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm max-h-[92vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 p-1.5 bg-white/80 rounded-full text-[#1A2744] hover:text-[#8B1A1A] transition-colors shadow"
        >
          <X size={18} />
        </button>

        {/* Top photo strip — tablescape + floral side by side */}
        <div className="grid grid-cols-2 h-32 shrink-0">
          <div className="relative overflow-hidden">
            <Image
              src="/images/christmas-popup-tablescape.png"
              alt="Christmas tablescape"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="relative overflow-hidden">
            <Image
              src="/images/christmas-popup-floral.png"
              alt="Holiday floral arrangement"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Main flyer image */}
        <div className="relative w-full overflow-y-auto" style={{ maxHeight: 'calc(92vh - 80px - 128px)' }}>
          <Image
            src="/images/christmas-popup-flyer.png"
            alt="Delicate Flowers – A Very Merry Tablescape"
            width={800}
            height={1422}
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        {/* Book Now CTA */}
        <div className="p-4 bg-white shrink-0">
          <a
            href="https://calendar.app.google/mEhKoq1ZgiX9uZUa8"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center px-8 py-4 bg-[#8B1A1A] text-white font-sans text-sm tracking-widest uppercase hover:bg-[#1A2744] transition-colors font-bold rounded-sm"
          >
            Book Now
          </a>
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
