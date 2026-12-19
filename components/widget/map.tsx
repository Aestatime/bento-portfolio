'use client'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useEffect, useRef } from 'react'
import { Minus, Plus } from 'lucide-react'

export default function InteractiveMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)

  useEffect(() => {
    if (!containerRef.current) return

    let cancelled = false
    let map: any

import('maplibre-gl').then((mod) => {
  const maplibregl: any = (mod as any).default ?? mod
  if (cancelled || !containerRef.current) return

  // MapLibre v6: beri tahu alamat worker (harus sebelum peta dibuat)
  const setWorkerUrl = (mod as any).setWorkerUrl ?? maplibregl.setWorkerUrl
  if (typeof setWorkerUrl === 'function') {
    setWorkerUrl(
      new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).toString()
    )
  }

  map = new maplibregl.Map({
    container: containerRef.current,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [112.748, -7.2623],
    zoom: 10.5,
    scrollZoom: false,
    attributionControl: false,
  })

  mapRef.current = map
})

    return () => {
      cancelled = true
      map?.remove()
      mapRef.current = null
    }
  }, [])

  return (
    <div className="relative isolate h-full w-full">
      <div ref={containerRef} className="h-full w-full overflow-hidden rounded-2xl" />

<button
  onClick={() => mapRef.current?.zoomOut()}
  aria-label="Zoom out"
  className="absolute bottom-4 left-4 z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-800 shadow-lg transition-colors hover:bg-gray-50"
>
  <Minus className="size-5" strokeWidth={2.75} />
</button>

<button
  onClick={() => mapRef.current?.zoomIn()}
  aria-label="Zoom in"
  className="absolute bottom-4 right-4 z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-800 shadow-lg transition-colors hover:bg-gray-50"
>
  <Plus className="size-5" strokeWidth={2.75} />
</button>
    </div>
  )
}