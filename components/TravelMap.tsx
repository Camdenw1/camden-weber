'use client'

import { useEffect, useRef } from 'react'
import * as L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { locations } from '@/lib/travel'
import geography from '@/lib/travel-geography.json'
import { mountAtlas } from '@/lib/mountAtlas'

export default function TravelMap() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const map = mountAtlas(L, ref.current!, geography.svg, locations)
    return () => { map.remove() }
  }, [])
  return <div ref={ref} className="travel-atlas" />
}
