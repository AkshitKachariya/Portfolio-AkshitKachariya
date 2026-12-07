import { useEffect, useRef } from 'react'

/**
 * Warm, organic particle field – reacts gently to mouse & scroll.
 * Keeps the earthy craft aesthetic while feeling alive.
 */
export default function ParticleCanvas() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })
  const scrollY = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    let animationId
    let width = 0
    let height = 0
    let dpr = 1

    // Particle pool – warm earthy tones
    const colors = [
      'rgba(192, 133, 82, 0.55)',   // taupe
      'rgba(140, 90, 60, 0.45)',    // olive-sage
      'rgba(222, 196, 173, 0.5)',   // sand
      'rgba(245, 233, 220, 0.6)',   // cream
      'rgba(75, 46, 43, 0.25)',     // dark olive
    ]

    const particles = []
    const PARTICLE_COUNT = Math.min(52, Math.floor((window.innerWidth * window.innerHeight) / 24000))

    class Particle {
      constructor() {
        this.reset(true)
      }

      reset(initial = false) {
        this.x = Math.random() * width
        this.y = initial ? Math.random() * height : -20
        this.size = 1.2 + Math.random() * 2.8
        this.speedY = 0.15 + Math.random() * 0.55
        this.speedX = (Math.random() - 0.5) * 0.35
        this.opacity = 0.25 + Math.random() * 0.55
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.wobble = Math.random() * Math.PI * 2
        this.wobbleSpeed = 0.008 + Math.random() * 0.02
      }

      update() {
        this.wobble += this.wobbleSpeed
        this.x += this.speedX + Math.sin(this.wobble) * 0.25
        this.y += this.speedY

        // Gentle mouse repulsion
        const dx = this.x - mouse.current.x
        const dy = this.y - mouse.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 140) {
          const force = (140 - dist) / 140
          this.x += (dx / dist) * force * 1.8
          this.y += (dy / dist) * force * 1.8
        }

        // Subtle scroll influence
        this.y += scrollY.current * 0.0008

        if (this.y > height + 30 || this.x < -30 || this.x > width + 30) {
          this.reset()
        }
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.globalAlpha = this.opacity
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function init() {
      particles.length = 0
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle())
      }
    }

    function drawConnections() {
      // Soft lines between nearby particles using squared-distance early exit
      const maxDist = 110
      const maxDistSq = maxDist * maxDist
      ctx.lineWidth = 0.6
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq)
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(192, 133, 82, ${0.12 * (1 - dist / maxDist)})`
            ctx.stroke()
          }
        }
      }
    }

    function animate() {
      if (document.hidden) {
        animationId = requestAnimationFrame(animate)
        return
      }
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        particles[i].update()
        particles[i].draw()
      }

      drawConnections()
      animationId = requestAnimationFrame(animate)
    }

    // Event handlers
    const onMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    const onMouseLeave = () => {
      mouse.current.x = -9999
      mouse.current.y = -9999
    }

    const onScroll = () => {
      scrollY.current = window.scrollY
    }

    const handleResize = () => {
      resize()
      init()
    }

    // Init
    resize()
    init()
    animate()

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft base gradient so particles sit on warm cream */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, #FFF8F0 0%, #FFF8F0 70%, #F5E9DC 100%)',
        }}
      />

      {/* Live particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.85 }}
      />

      {/* Architectural corner markers – unique identity */}
      <div className="hidden md:block absolute top-8 left-24 text-[#C08552]/70 font-code-mono text-xs select-none animate-pulse">
        + 21.1702° N, 72.8311° E
      </div>
      <div className="hidden md:block absolute top-8 right-12 text-[#C08552]/70 font-code-mono text-xs select-none animate-pulse">
        AK
      </div>

      {/* Ultra-subtle grid for craft paper feel */}
      <div
        className="absolute inset-0 opacity-[0.028] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#4B2E2B 1px, transparent 1px),
            linear-gradient(90deg, #4B2E2B 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  )
}
