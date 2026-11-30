import { useEffect, useRef, useState } from 'react'

const PETAL_COLORS    = ['#F5D0D8', '#F2C4CE', '#FAD5DD', '#E8B8C4', '#F5E0E6', '#EDA8BC', '#FBE8ED']
const SPARK_COLORS    = ['#C9A84C', '#E8D5A3', '#F5EDD0', '#DFBF67']
const HEART_COLORS    = ['#E8A5B5', '#F2C4CE', '#D48A9D', '#C9A84C']
const CONFETTI_COLORS = ['#F2C4CE', '#C9A84C', '#E8D5A3', '#8B3A52', '#9BAD9A', '#FAD5DD']

const rnd = (a, b) => a + Math.random() * (b - a)

function makePetal(W, startY = null) {
  const size = rnd(5, 12.5)
  return {
    x: rnd(0, W),
    y: startY !== null ? startY : rnd(-50, -5),
    vx: rnd(-0.5, 0.5),
    vy: rnd(0.55, 1.35),
    rot: rnd(0, Math.PI * 2),
    rotV: rnd(-0.022, 0.022),
    sw: rnd(0.4, 0.9),
    swT: rnd(0, Math.PI * 2),
    swS: rnd(0.007, 0.019),
    size,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: rnd(0.5, 0.88),
  }
}

function makeSpark(W, H) {
  return {
    x: rnd(0, W),
    y: rnd(0, H * 0.72),
    vx: rnd(-0.08, 0.08),
    vy: rnd(-0.1, 0.04),
    life: 0,
    maxLife: rnd(80, 190),
    size: rnd(1, 2.4),
    color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
    isBurst: false,
  }
}

function makeBurstSpark(cx, cy) {
  const angle = rnd(0, Math.PI * 2)
  const speed = rnd(1.2, 4.4)
  return {
    x: cx + Math.cos(angle) * rnd(10, 60),
    y: cy + Math.sin(angle) * rnd(8, 40),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - rnd(0.4, 1.4),
    life: 0,
    maxLife: rnd(55, 110),
    size: rnd(1.6, 3.6),
    color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
    isBurst: true,
  }
}

function makeTapHeart(x, y, sizeScale = 1) {
  return {
    x: x + rnd(-10, 10),
    y: y + rnd(-6, 6),
    vx: rnd(-0.65, 0.65),
    vy: rnd(-1.9, -0.85),
    life: 0,
    maxLife: rnd(48, 76),
    size: rnd(5.5, 10) * sizeScale,
    rot: rnd(-0.35, 0.35),
    color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
  }
}

function makeConfetti(cx, cy) {
  const angle = rnd(-Math.PI * 0.92, -Math.PI * 0.08)
  const speed = rnd(2.2, 6.2)
  return {
    x: cx + rnd(-30, 30),
    y: cy + rnd(-15, 15),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - rnd(0.5, 2.0),
    rot: rnd(0, Math.PI * 2),
    rotV: rnd(-0.14, 0.14),
    w: rnd(5, 9),
    h: rnd(3, 5.5),
    life: 0,
    maxLife: rnd(85, 145),
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
  }
}

function drawPetal(ctx, p) {
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  ctx.globalAlpha = p.alpha
  ctx.fillStyle = p.color
  ctx.beginPath()
  ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(201,168,76,0.3)'
  ctx.beginPath()
  ctx.arc(0, 0, p.size * 0.17, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawSpark(ctx, s) {
  const lr = s.life / s.maxLife
  const a = lr < 0.2 ? lr / 0.2 : lr > 0.65 ? 1 - (lr - 0.65) / 0.35 : 1
  ctx.save()
  ctx.globalAlpha = Math.max(0, a * (s.isBurst ? 0.95 : 0.8))
  ctx.fillStyle = s.color
  ctx.translate(s.x, s.y)
  const r = s.size
  ctx.beginPath()
  ctx.moveTo(0, -r * 2.3)
  ctx.lineTo(r * 0.4, -r * 0.4)
  ctx.lineTo(r * 2.3, 0)
  ctx.lineTo(r * 0.4, r * 0.4)
  ctx.lineTo(0, r * 2.3)
  ctx.lineTo(-r * 0.4, r * 0.4)
  ctx.lineTo(-r * 2.3, 0)
  ctx.lineTo(-r * 0.4, -r * 0.4)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawHeart(ctx, h) {
  const lr = h.life / h.maxLife
  const alpha = lr < 0.15 ? lr / 0.15 : 1 - Math.pow((lr - 0.15) / 0.85, 1.4)
  ctx.save()
  ctx.translate(h.x, h.y)
  ctx.rotate(h.rot)
  ctx.globalAlpha = Math.max(0, alpha * 0.88)
  ctx.fillStyle = h.color
  const s = h.size * 0.55
  ctx.beginPath()
  ctx.moveTo(0, s * 0.55)
  ctx.bezierCurveTo(-s * 1.15, -s * 0.35, -s * 1.45, -s * 1.35, 0, -s * 0.55)
  ctx.bezierCurveTo(s * 1.45, -s * 1.35, s * 1.15, -s * 0.35, 0, s * 0.55)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawConfetti(ctx, c) {
  const lr = c.life / c.maxLife
  const alpha = lr > 0.7 ? 1 - (lr - 0.7) / 0.3 : 0.9
  ctx.save()
  ctx.translate(c.x, c.y)
  ctx.rotate(c.rot)
  ctx.globalAlpha = Math.max(0, alpha)
  ctx.fillStyle = c.color
  ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
  ctx.restore()
}

export default function ParticleCanvas({ active = true, intensity = 'normal', burstKey = 0 }) {
  const ref          = useRef(null)
  const animId       = useRef(null)
  const petals       = useRef([])
  const sparks       = useRef([])
  const hearts       = useRef([])
  const confetti     = useRef([])
  const intensityRef = useRef(intensity)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    intensityRef.current = intensity
  }, [intensity])

  // Celebratory sparkle burst around center on envelope open
  useEffect(() => {
    if (!burstKey || reducedMotion || !ref.current) return
    const W = ref.current.width || window.innerWidth
    const H = ref.current.height || window.innerHeight
    const cx = W / 2
    const cy = H / 2
    for (let i = 0; i < 40; i++) sparks.current.push(makeBurstSpark(cx, cy))
    for (let i = 0; i < 10; i++) petals.current.push(makePetal(W, rnd(-20, H * 0.3)))
  }, [burstKey, reducedMotion])

  // Tap/click anywhere spawns gentle tiny hearts (#3) + listen for countdown celebration (#12)
  useEffect(() => {
    if (!active || reducedMotion) return

    const onPointerDown = (e) => {
      if (hearts.current.length > 28) return
      const count = 4
      for (let i = 0; i < count; i++) {
        hearts.current.push(makeTapHeart(e.clientX, e.clientY))
      }
    }

    const onCelebrate = (e) => {
      const W = window.innerWidth
      const H = window.innerHeight
      const cx = e.detail?.x ?? W / 2
      const cy = e.detail?.y ?? H * 0.5
      for (let i = 0; i < 16; i++) hearts.current.push(makeTapHeart(cx + rnd(-60, 60), cy + rnd(-20, 20), 1.15))
      for (let i = 0; i < 34; i++) confetti.current.push(makeConfetti(cx, cy))
      for (let i = 0; i < 18; i++) sparks.current.push(makeBurstSpark(cx, cy))
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('wedding:celebrate', onCelebrate)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('wedding:celebrate', onCelebrate)
    }
  }, [active, reducedMotion])

  useEffect(() => {
    if (!active || reducedMotion) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    if (petals.current.length === 0) {
      for (let i = 0; i < 12; i++) {
        petals.current.push(makePetal(W, rnd(0, H * 0.8)))
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, W, H)
      const isGentle  = intensityRef.current === 'gentle'
      const maxPetals = isGentle ? 22 : 52
      const petalRate = isGentle ? 0.14 : 0.34
      const maxSparks = isGentle ? 16 : 32
      const sparkRate = isGentle ? 0.10 : 0.20

      if (petals.current.length < maxPetals && Math.random() < petalRate) petals.current.push(makePetal(W))
      if (sparks.current.length < maxSparks && Math.random() < sparkRate) sparks.current.push(makeSpark(W, H))

      petals.current = petals.current.filter((p) => p.y < H + 25)
      petals.current.forEach((p) => {
        p.swT += p.swS
        p.x += p.vx + Math.sin(p.swT) * p.sw
        p.y += p.vy
        p.rot += p.rotV
        drawPetal(ctx, p)
      })

      sparks.current = sparks.current.filter((s) => s.life < s.maxLife)
      sparks.current.forEach((s) => {
        if (s.isBurst) {
          s.vx *= 0.975
          s.vy = s.vy * 0.975 + 0.025
        }
        s.x += s.vx
        s.y += s.vy
        s.life++
        drawSpark(ctx, s)
      })

      hearts.current = hearts.current.filter((h) => h.life < h.maxLife)
      hearts.current.forEach((h) => {
        h.x += h.vx
        h.y += h.vy
        h.vy *= 0.992
        h.life++
        drawHeart(ctx, h)
      })

      confetti.current = confetti.current.filter((c) => c.life < c.maxLife)
      confetti.current.forEach((c) => {
        c.vx *= 0.985
        c.vy += 0.08
        c.x += c.vx
        c.y += c.vy
        c.rot += c.rotV
        c.life++
        drawConfetti(ctx, c)
      })

      animId.current = requestAnimationFrame(animate)
    }

    animate()
    return () => {
      cancelAnimationFrame(animId.current)
      window.removeEventListener('resize', resize)
    }
  }, [active, reducedMotion])

  if (!active || reducedMotion) return null
  return (
    <canvas
      ref={ref}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  )
}
