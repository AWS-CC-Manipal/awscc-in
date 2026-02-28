"use client"

import { useEffect, useRef } from "react"

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  ★  ALL CONTROLS — edit only this section  ★
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const LINE_1 = "AWS CC"
const LINE_2 = "IS ALL YOU NEED"

// ── Header height ─────────────────────────────────────────
// Your header uses h-16 = 64px. Canvas starts below it so
// the top slider is never hidden behind the header.
// Change this number if your header height ever changes.
const HEADER_HEIGHT = 64 // px

// ── Speed ─────────────────────────────────────────────────
// ONE number — ball and all 4 sliders scale together.
// Why it felt slow on your screen: larger monitor → bigger scale
// factor → same "6 px/frame" covers a smaller % of the canvas.
// Raise this number to make it feel faster on large screens.
const BALL_SPEED_BASE = 10 // px/frame at 1000px canvas width

// ── Ball radius ───────────────────────────────────────────
// Fraction of one pixel-block size used as the ball radius.
// 0.5 = original (radius = half block).  0.35 = visually smaller.
// Why it looked big: large screen → large adjLarge → large radius.
const BALL_RADIUS_MULTIPLIER = 0.35 // 0.2 small · 0.35 medium · 0.5 original

// ── Row gradient colors ────────────────────────────────────
// 5 rows per line, 10 total.
// [0..4] = LINE_1 top→bottom   [5..9] = LINE_2 top→bottom
// Edit any hex — the whole horizontal row updates instantly.
const ROW_COLORS: string[] = [
  "#001F6B", // row 0 — deepest midnight navy
  "#0038C8", // row 1 — royal blue
  "#3B7DD8", // row 2 — mid blue
  "#CC7700", // row 3 — amber
  "#FF9900", // row 4 — AWS orange  ← LINE_1 bottom
  "#FF8800", // row 5 — warm orange ← LINE_2 top
  "#E06000", // row 6 — burnt orange
  "#C24000", // row 7 — deep orange-red
  "#962800", // row 8 — dark red-orange
  "#6B1400", // row 9 — deep maroon ← LINE_2 bottom
]

// ── Base colors ────────────────────────────────────────────
const UNHIT_COLOR      = "#FFFFFF"
const BACKGROUND_COLOR = "#000000"
const BALL_COLOR       = "#FFFFFF"
const PADDLE_COLOR     = "#FFFFFF"

// ── Glow ──────────────────────────────────────────────────
const GLOW_BLUR   = 14 // px on hit blocks (0 = off)
const PADDLE_GLOW = 8  // px on sliders

const LETTER_SPACING = 1
const WORD_SPACING   = 3

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  PIXEL MAP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const PIXEL_MAP: Record<string, number[][]> = {
  A: [[0,1,1,0],[1,0,0,1],[1,1,1,1],[1,0,0,1],[1,0,0,1]],
  W: [[1,0,0,0,1],[1,0,0,0,1],[1,0,1,0,1],[1,1,0,1,1],[1,0,0,0,1]],
  S: [[1,1,1,1],[1,0,0,0],[1,1,1,1],[0,0,0,1],[1,1,1,1]],
  C: [[1,1,1,1],[1,0,0,0],[1,0,0,0],[1,0,0,0],[1,1,1,1]],
  I: [[1,1,1],[0,1,0],[0,1,0],[0,1,0],[1,1,1]],
  L: [[1,0,0,0],[1,0,0,0],[1,0,0,0],[1,0,0,0],[1,1,1,1]],
  Y: [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  O: [[1,1,1,1],[1,0,0,1],[1,0,0,1],[1,0,0,1],[1,1,1,1]],
  U: [[1,0,0,1],[1,0,0,1],[1,0,0,1],[1,0,0,1],[1,1,1,1]],
  N: [[1,0,0,0,1],[1,1,0,0,1],[1,0,1,0,1],[1,0,0,1,1],[1,0,0,0,1]],
  E: [[1,1,1,1],[1,0,0,0],[1,1,1,1],[1,0,0,0],[1,1,1,1]],
  D: [[1,1,1,0],[1,0,0,1],[1,0,0,1],[1,0,0,1],[1,1,1,0]],
  B: [[1,1,1,0],[1,0,0,1],[1,1,1,0],[1,0,0,1],[1,1,1,0]],
  F: [[1,1,1,1],[1,0,0,0],[1,1,1,0],[1,0,0,0],[1,0,0,0]],
  G: [[1,1,1,1,1],[1,0,0,0,0],[1,0,1,1,1],[1,0,0,0,1],[1,1,1,1,1]],
  H: [[1,0,0,1],[1,0,0,1],[1,1,1,1],[1,0,0,1],[1,0,0,1]],
  J: [[0,0,1,1],[0,0,0,1],[0,0,0,1],[1,0,0,1],[1,1,1,1]],
  K: [[1,0,0,1],[1,0,1,0],[1,1,0,0],[1,0,1,0],[1,0,0,1]],
  M: [[1,0,0,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  P: [[1,1,1,1],[1,0,0,1],[1,1,1,1],[1,0,0,0],[1,0,0,0]],
  Q: [[0,1,1,0],[1,0,0,1],[1,0,1,1],[1,0,0,1],[0,1,1,1]],
  R: [[1,1,1,1],[1,0,0,1],[1,1,1,1],[1,0,1,0],[1,0,0,1]],
  T: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  V: [[1,0,0,0,1],[1,0,0,0,1],[0,1,0,1,0],[0,1,0,1,0],[0,0,1,0,0]],
  X: [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,1]],
  Z: [[1,1,1,1],[0,0,1,0],[0,1,0,0],[1,0,0,0],[1,1,1,1]],
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
interface Pixel  { x:number; y:number; size:number; hit:boolean; rowColor:string }
interface Ball   { x:number; y:number; dx:number; dy:number; radius:number }
interface Paddle { x:number; y:number; width:number; height:number; targetY:number; isVertical:boolean }

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export function Hero(): React.ReactElement {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const pixelsRef  = useRef<Pixel[]>([])
  const ballRef    = useRef<Ball>({ x:0, y:0, dx:0, dy:0, radius:0 })
  const paddlesRef = useRef<Paddle[]>([])
  const scaleRef   = useRef<number>(1)
  const rafRef     = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Canvas height excludes the header so game bounds sit below it
    const canvasW = () => window.innerWidth
    const canvasH = () => window.innerHeight - HEADER_HEIGHT

    const calcWordWidth = (word: string, ps: number): number =>
      word.split("").reduce((w, l) => {
        const lw = PIXEL_MAP[l]?.[0]?.length ?? 0
        return w + lw * ps + LETTER_SPACING * ps
      }, 0) - LETTER_SPACING * ps

    const calcLineWidth = (line: string, ps: number): number =>
      line.split(" ").reduce((t, w, i) =>
        t + calcWordWidth(w, ps) + (i > 0 ? WORD_SPACING * ps : 0), 0)

    const stampLine = (line: string, ps: number, startY: number, rowOffset: number): void => {
      const totalW = calcLineWidth(line, ps)
      let sx = (canvas.width - totalW) / 2
      line.split(" ").forEach((word, wi) => {
        if (wi > 0) sx += WORD_SPACING * ps
        word.split("").forEach((letter) => {
          const pm = PIXEL_MAP[letter]
          if (!pm) return
          for (let i = 0; i < pm.length; i++) {
            for (let j = 0; j < pm[i].length; j++) {
              if (pm[i][j]) {
                pixelsRef.current.push({
                  x: sx + j * ps, y: startY + i * ps, size: ps,
                  hit: false,
                  rowColor: ROW_COLORS[Math.min(rowOffset + i, ROW_COLORS.length - 1)],
                })
              }
            }
          }
          sx += (pm[0].length + LETTER_SPACING) * ps
        })
      })
    }

    const initializeGame = (): void => {
      const scale = scaleRef.current
      const SPEED = BALL_SPEED_BASE * scale
      const LP    = 8 * scale  // large pixel base
      const SP    = 4 * scale  // small pixel base

      pixelsRef.current = []

      const maxW   = Math.max(calcLineWidth(LINE_1, LP), calcLineWidth(LINE_2, SP))
      const sf     = (canvas.width * 0.8) / maxW
      const adjL   = LP * sf
      const adjS   = SP * sf

      const h1     = 5 * adjL
      const gap    = 5 * adjL
      const totalH = h1 + gap + 5 * adjS
      const sy1    = (canvas.height - totalH) / 2

      stampLine(LINE_1, adjL, sy1,           0)
      stampLine(LINE_2, adjS, sy1 + h1 + gap, 5)

      // Ball radius controlled by BALL_RADIUS_MULTIPLIER
      ballRef.current = {
        x: canvas.width * 0.9, y: canvas.height * 0.1,
        dx: -SPEED, dy: SPEED,
        radius: adjL * BALL_RADIUS_MULTIPLIER,
      }

      const pw = adjL
      const pl = 10 * adjL

      paddlesRef.current = [
        // Left
        { x:0, y:canvas.height/2-pl/2, width:pw, height:pl, targetY:canvas.height/2-pl/2, isVertical:true },
        // Right
        { x:canvas.width-pw, y:canvas.height/2-pl/2, width:pw, height:pl, targetY:canvas.height/2-pl/2, isVertical:true },
        // Top — y:0 = top of the canvas, which is already below the header
        { x:canvas.width/2-pl/2, y:0, width:pl, height:pw, targetY:canvas.width/2-pl/2, isVertical:false },
        // Bottom
        { x:canvas.width/2-pl/2, y:canvas.height-pw, width:pl, height:pw, targetY:canvas.width/2-pl/2, isVertical:false },
      ]
    }

    const updateGame = (): void => {
      const ball    = ballRef.current
      const paddles = paddlesRef.current
      const SPD     = Math.hypot(ball.dx, ball.dy)

      ball.x += ball.dx
      ball.y += ball.dy

      if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) ball.dy = -ball.dy
      if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width)  ball.dx = -ball.dx

      paddles.forEach((p) => {
        if (p.isVertical) {
          if (ball.x - ball.radius < p.x + p.width && ball.x + ball.radius > p.x &&
              ball.y > p.y && ball.y < p.y + p.height) ball.dx = -ball.dx
        } else {
          if (ball.y - ball.radius < p.y + p.height && ball.y + ball.radius > p.y &&
              ball.x > p.x && ball.x < p.x + p.width) ball.dy = -ball.dy
        }
      })

      // Constant-speed tracking — guarantees 100% slider collision
      paddles.forEach((p) => {
        if (p.isVertical) {
          p.targetY = Math.max(0, Math.min(canvas.height - p.height, ball.y - p.height / 2))
          p.y += Math.max(-SPD, Math.min(SPD, p.targetY - p.y))
        } else {
          p.targetY = Math.max(0, Math.min(canvas.width - p.width, ball.x - p.width / 2))
          p.x += Math.max(-SPD, Math.min(SPD, p.targetY - p.x))
        }
      })

      pixelsRef.current.forEach((px) => {
        if (!px.hit &&
            ball.x + ball.radius > px.x && ball.x - ball.radius < px.x + px.size &&
            ball.y + ball.radius > px.y && ball.y - ball.radius < px.y + px.size) {
          px.hit = true
          const cx = px.x + px.size / 2, cy = px.y + px.size / 2
          if (Math.abs(ball.x - cx) > Math.abs(ball.y - cy)) ball.dx = -ball.dx
          else                                                  ball.dy = -ball.dy
        }
      })
    }

    const drawGame = (): void => {
      ctx.fillStyle = BACKGROUND_COLOR
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      pixelsRef.current.forEach((px) => {
        ctx.shadowColor = px.hit ? px.rowColor : "transparent"
        ctx.shadowBlur  = px.hit ? GLOW_BLUR : 0
        ctx.fillStyle   = px.hit ? px.rowColor : UNHIT_COLOR
        ctx.fillRect(px.x, px.y, px.size, px.size)
      })
      ctx.shadowBlur = 0

      ctx.fillStyle = BALL_COLOR
      ctx.beginPath()
      ctx.arc(ballRef.current.x, ballRef.current.y, ballRef.current.radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.shadowColor = "rgba(255,255,255,0.6)"
      ctx.shadowBlur  = PADDLE_GLOW
      ctx.fillStyle   = PADDLE_COLOR
      paddlesRef.current.forEach((p) => ctx.fillRect(p.x, p.y, p.width, p.height))
      ctx.shadowBlur = 0
    }

    const gameLoop = (): void => { updateGame(); drawGame(); rafRef.current = requestAnimationFrame(gameLoop) }

    const resizeCanvas = (): void => {
      // Width = full viewport, Height = viewport minus header
      canvas.width     = canvasW()
      canvas.height    = canvasH()
      scaleRef.current = Math.min(canvas.width / 1000, canvas.height / 1000)
      initializeGame()
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    rafRef.current = requestAnimationFrame(gameLoop)
    return () => { window.removeEventListener("resize", resizeCanvas); cancelAnimationFrame(rafRef.current) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      // top-16 = 64px — sits directly below the sticky header (h-16)
      // height = 100vh minus header so bottom slider is also visible
      // Change top-16 → top-[Xpx] if your header height changes
      className="fixed left-0 top-16 w-full"
      style={{ height: `calc(100vh - ${HEADER_HEIGHT}px)` }}
      aria-label="AWS CC Is All You Need"
    />
  )
}

export default Hero