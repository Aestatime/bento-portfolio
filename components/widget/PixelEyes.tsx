// components/widget/PixelEyes.tsx
'use client'

import { useEffect, useRef, useState } from 'react'

const DOT = 6
const GAP = 3
const STEP = DOT + GAP
const RED = '#D4453A'
const OFFWHITE = '#3A3A38'
const WHITE = '#E8E6E0'
const COLS = 11
const ROWS = 9
const EYE_W = (COLS - 1) * STEP + DOT
const EYE_H = (ROWS - 1) * STEP + DOT
const EYE_GAP = 44

export default function PixelEyes() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<'AWAKE' | 'BLINK'>('AWAKE')

  const opennessRef = useRef(1)
  const pupilXRef = useRef(0)
  const pupilYRef = useRef(0)
  const targetPupilXRef = useRef(0)
  const targetPupilYRef = useRef(0)
  const blinkingRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const totalW = EYE_W * 2 + EYE_GAP
    const marginX = (canvas.width - totalW) / 2
    const marginY = (canvas.height - EYE_H) / 2
    const eye1X = marginX
    const eye2X = marginX + EYE_W + EYE_GAP
    const eyeY = marginY

    function drawDot(x: number, y: number, color: string) {
      ctx!.fillStyle = color
      ctx!.beginPath()
      ctx!.arc(x, y, DOT / 2, 0, Math.PI * 2)
      ctx!.fill()
    }

    function drawEye(offsetX: number, offsetY: number, openness: number, pupilShiftX: number, pupilShiftY: number) {
      const openRows = Math.max(1, Math.round(ROWS * openness))
      const startRow = Math.floor((ROWS - openRows) / 2)

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const inEye = r >= startRow && r < startRow + openRows
          let color = OFFWHITE

          if (openness < 0.15) {
            if (r === Math.floor(ROWS / 2)) color = RED
          } else if (inEye) {
            const cx = COLS / 2 + pupilShiftX
            const cy = startRow + openRows / 2 + pupilShiftY
            const dx = c - cx
            const dy = r - cy
            const dist = Math.sqrt(dx * dx + dy * dy)
            color = dist < 1.6 && openness > 0.5 ? RED : WHITE
          }

          drawDot(offsetX + c * STEP, offsetY + r * STEP, color)
        }
      }
    }

    function render() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height)
      drawEye(eye1X, eyeY, opennessRef.current, pupilXRef.current, pupilYRef.current)
      drawEye(eye2X, eyeY, opennessRef.current, pupilXRef.current, pupilYRef.current)
    }

    function doBlink() {
      if (blinkingRef.current) return
      blinkingRef.current = true
      setStatus('BLINK')
      let frame = 0
      const totalFrames = 12
      const interval = setInterval(() => {
        frame++
        const t = frame / totalFrames
        opennessRef.current = t < 0.5 ? 1 - t / 0.5 : (t - 0.5) / 0.5
        render()
        if (frame >= totalFrames) {
          clearInterval(interval)
          opennessRef.current = 1
          blinkingRef.current = false
          setStatus('AWAKE')
          render()
        }
      }, 16)
    }

    let blinkTimeout: ReturnType<typeof setTimeout>
    function scheduleNextBlink() {
      const delay = 2000 + Math.random() * 3000
      blinkTimeout = setTimeout(() => {
        doBlink()
        scheduleNextBlink()
      }, delay)
    }

    function handleMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect()
      const inside =
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom

      if (inside) {
        const relX = (e.clientX - rect.left) / rect.width - 0.5
        const relY = (e.clientY - rect.top) / rect.height - 0.5
        targetPupilXRef.current = relX * 3.2
        targetPupilYRef.current = relY * 1.8
      } else {
        targetPupilXRef.current = 0
        targetPupilYRef.current = 0
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('click', doBlink)

    let rafId: number
    function animatePupil() {
      pupilXRef.current += (targetPupilXRef.current - pupilXRef.current) * 0.15
      pupilYRef.current += (targetPupilYRef.current - pupilYRef.current) * 0.15
      if (!blinkingRef.current) render()
      rafId = requestAnimationFrame(animatePupil)
    }

    render()
    scheduleNextBlink()
    animatePupil()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('click', doBlink)
      clearTimeout(blinkTimeout)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="bg-black rounded-3xl px-5 pt-6 pb-4.5 w-full h-72 box-border flex flex-col justify-center">
      <canvas
        ref={canvasRef}
        width={280}
        height={140}
        className="block mx-auto cursor-pointer"
        style={{ width: '100%', maxWidth: 280, height: 'auto', aspectRatio: '280 / 140' }}
      />
      <div className="absolute bottom-5 left-5 right-5 flex justify-between items-center">
        <span className="font-mono text-[11px] tracking-widest text-zinc-500">
          HELLO! 👋🏻
        </span>
        <span className="font-mono text-[11px] tracking-wider text-[#D4453A]">
          ● {status}
        </span>
      </div>
    </div>
  )
}