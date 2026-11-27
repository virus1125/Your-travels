'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { Destination } from '@/src/data/destinations'
import { openEnquiryPopup } from '@/src/components/PopUpEnquiryForm'

const SCENE_ASSETS = {
  sky: 'https://raft-blast-61784561.figma.site/_assets/v11/16b5007d9c93971e26ffe4e0e3e37946f6bd538c.png',
  backFour:
    'https://raft-blast-61784561.figma.site/_assets/v11/8a7f8af50e0ce92ec2e228e7b0b4112178c51cf1.png',
  bazaar:
    'https://raft-blast-61784561.figma.site/_assets/v11/864afe00e41e2fa20a5aa546e15cb807e0f81384.png',
  splitLeft:
    'https://raft-blast-61784561.figma.site/_assets/v11/7536d7b60a1fce482cf6edf3f0bffd3bad5d0f8a.png',
  splitRight:
    'https://raft-blast-61784561.figma.site/_assets/v11/392db6a6a6b98e868bd7f8d3f55bb719d51e5028.png',
  bridge:
    'https://raft-blast-61784561.figma.site/_assets/v11/c6a6d8ef49bca43f708aa852692942c45ec950d4.png',
  frameTwo:
    'https://raft-blast-61784561.figma.site/_assets/v11/ba75252bab2b1c510987b74837770f7bc8a6b2d4.png',
} as const

const PIN_ICONS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230438_d526b8b6-8a2e-4e3b-9993-3908acae03a7.png',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230442_140bc25b-b165-4249-904a-f708bff6970e.png',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230448_825949c9-ccdb-4857-b4a6-e349eccc9010.png',
] as const

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))

const smoothstep = (e0: number, e1: number, v: number) => {
  const x = clamp((v - e0) / (e1 - e0))
  return x * x * (3 - 2 * x)
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const segmentInOut = (s: number, a: number, b: number, c: number, d: number) => {
  const enter = smoothstep(a, b, s)
  const exit = smoothstep(c, d, s)
  return { enter, exit, active: enter * (1 - exit) }
}

/**
 * Sticky 3700px multi-layer parallax scroll stage + infinite 3-set destination
 * card carousel, preserving the exact choreography and CSS custom properties.
 */
export default function CinemaHeroClient({
  sights,
  destinationCount,
  packageCount,
}: {
  sights: Destination[]
  destinationCount: number
  packageCount: number
}) {
  const router = useRouter()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const originalCount = sights.length
  const [activeSight, setActiveSight] = useState(originalCount)
  const activeSightRef = useRef(originalCount)
  const [isJumping, setIsJumping] = useState(false)

  const syncShift = useCallback((index: number) => {
    const track = trackRef.current
    const firstCard = cardRefs.current[0]
    if (!track || !firstCard) return

    const cardWidth = firstCard.offsetWidth
    const gap = parseFloat(getComputedStyle(track).columnGap || '0')
    document.documentElement.style.setProperty(
      '--sights-shift',
      `${-(cardWidth + gap) * index}px`
    )
  }, [])

  const applyActiveIndex = useCallback(
    (index: number) => {
      activeSightRef.current = index
      setActiveSight(index)
      syncShift(index)
    },
    [syncShift]
  )

  const jumpSightSlider = useCallback(
    (index: number) => {
      setIsJumping(true)
      applyActiveIndex(index)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsJumping(false)
        })
      })
    },
    [applyActiveIndex]
  )

  const normalizeSightSlider = useCallback(() => {
    const current = activeSightRef.current
    if (current >= originalCount * 2) {
      jumpSightSlider(current - originalCount)
    } else if (current < originalCount) {
      jumpSightSlider(current + originalCount)
    }
  }, [jumpSightSlider, originalCount])

  const moveSightSlider = (dir: number) => {
    applyActiveIndex(activeSightRef.current + dir)
  }

  const handleCardActivate = (index: number, slug: string) => {
    if (activeSightRef.current === index) {
      router.push(`/destination/${slug}`)
      return
    }
    applyActiveIndex(index)
  }

  useEffect(() => {
    const section = sectionRef.current
    const controls = controlsRef.current
    if (!section) return

    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0
    let targetScroll = 0
    let smoothScroll = 0
    let initialized = false
    let rafPending = false
    let rafId = 0

    const getScrollDistance = () =>
      clamp(-section.getBoundingClientRect().top, 0, section.offsetHeight - window.innerHeight)

    const update = () => {
      rafPending = false

      targetScroll = getScrollDistance()
      if (!initialized || reduceMotion.matches) {
        smoothScroll = targetScroll
        initialized = true
      } else {
        smoothScroll = lerp(smoothScroll, targetScroll, 0.14)
      }
      if (Math.abs(smoothScroll - targetScroll) < 0.08) smoothScroll = targetScroll

      mouseX = lerp(mouseX, targetMouseX, 0.12)
      mouseY = lerp(mouseY, targetMouseY, 0.12)

      const frame2 = segmentInOut(smoothScroll, 560, 900, 1300, 1620)
      const frame3 = segmentInOut(smoothScroll, 1760, 2140, 2540, 2700)
      const progress = clamp(smoothScroll / 2700)
      const introExit = smoothstep(90, 650, smoothScroll)
      const sightsEnterRaw = smoothstep(2760, 3560, smoothScroll)
      const sightsEnter = Math.pow(sightsEnterRaw, 1.55)
      const sightsControlsEnter = smoothstep(3360, 3660, smoothScroll)
      const blurActive = clamp(frame2.active + frame3.active)
      const frame2Opacity = frame2.active * (1 - frame3.enter)
      const splitDrift = Math.pow(frame2.enter, 1.5)
      const panel2Opacity = frame2.active * (1 - frame2.exit)
      const panel3Opacity = frame3.active * (1 - frame3.exit)
      const backScale = 0.76 + progress * 0.2 + frame2.enter * 0.18 + frame3.enter * 0.16
      const sharedHeroY = progress * -74
      const sharedHeroScale = progress * 0.23
      const isMobilePortrait = window.innerWidth <= 640
      const sightsMinTop = isMobilePortrait ? 152 : 112
      const sightsScreenTop =
        Math.min(220, Math.max(sightsMinTop, window.innerHeight * 0.19)) - 50
      const sightsParentTop =
        window.innerHeight - (window.innerHeight - sightsScreenTop) / backScale
      const sightsParentLeft = isMobilePortrait
        ? 0.53 * window.innerWidth - (0.5 * window.innerWidth) / backScale
        : 0

      root.style.setProperty('--mx', (reduceMotion.matches ? 0 : mouseX).toFixed(4))
      root.style.setProperty('--my', (reduceMotion.matches ? 0 : mouseY).toFixed(4))

      root.style.setProperty('--back-opacity', String(1 - frame2.active * 0.06))
      root.style.setProperty('--back-x', `${mouseX * -12}px`)
      root.style.setProperty('--back-y', `${mouseY * -4}px`)
      root.style.setProperty('--back-scale', String(backScale))
      root.style.setProperty('--four-y', `${10 + progress * 10}vh`)
      root.style.setProperty('--four-scale', String(0.78 + progress * 0.16))
      root.style.setProperty('--bazaar-y', `${20 - progress * 8}vh`)
      root.style.setProperty('--blur-px', `${blurActive * 14}px`)
      root.style.setProperty('--back-brightness', String(1 - blurActive * 0.255))
      root.style.setProperty('--bazaar-blur-px', `${frame2.active * 14}px`)
      root.style.setProperty(
        '--bazaar-brightness',
        String(1 - frame2.active * 0.255 - frame3.active * 0.06)
      )
      root.style.setProperty('--bazaar-saturation', String(1 + frame3.active * 0.18))
      root.style.setProperty('--shade-opacity', '1')
      root.style.setProperty('--shade-z', frame2.active > 0.02 ? '2' : '0')
      root.style.setProperty('--shade-top-alpha', String(blurActive * 0.465))
      root.style.setProperty('--shade-mid-alpha', String(blurActive * 0.42))
      root.style.setProperty('--shade-bottom-alpha', String(blurActive * 0.51))

      root.style.setProperty('--title-y', `${introExit * -210}px`)
      root.style.setProperty('--title-scale', String(1 - introExit * 0.08))
      root.style.setProperty('--title-opacity', String(1 - introExit))

      root.style.setProperty('--bridge-x', `calc(-50% + ${mouseX * 18}px)`)
      root.style.setProperty(
        '--bridge-y',
        `${mouseY * 8 + sharedHeroY - frame2.exit * 760}px`
      )
      root.style.setProperty('--bridge-bottom', `${5 - frame2.enter * 13}vh`)
      root.style.setProperty('--bridge-width', `${67.2 + frame2.enter * 37.8}vw`)
      root.style.setProperty(
        '--bridge-scale',
        String(1.02 + sharedHeroScale + frame2.exit * 0.46)
      )

      root.style.setProperty(
        '--split-left-x',
        `calc(-50% + ${-splitDrift * 46}vw + ${mouseX * 22}px)`
      )
      root.style.setProperty(
        '--split-left-y',
        `${mouseY * 10 + sharedHeroY - splitDrift * 180}px`
      )
      root.style.setProperty(
        '--split-left-scale',
        String(1 + sharedHeroScale + frame2.enter * 0.74)
      )
      root.style.setProperty(
        '--split-right-x',
        `calc(-50% + ${splitDrift * 46}vw + ${mouseX * 22}px)`
      )
      root.style.setProperty(
        '--split-right-y',
        `${mouseY * 10 + sharedHeroY - splitDrift * 180}px`
      )
      root.style.setProperty(
        '--split-right-scale',
        String(1 + sharedHeroScale + frame2.enter * 0.74)
      )

      root.style.setProperty('--frame2-opacity', String(frame2Opacity))
      root.style.setProperty('--frame2-x', `calc(-50% + ${mouseX * 10}px)`)
      root.style.setProperty(
        '--frame2-y',
        `calc(-50% + ${mouseY * 8 - frame2.exit * 150}px)`
      )
      root.style.setProperty(
        '--frame2-scale',
        String(1.06 + frame2.enter * 0.08 + frame2.exit * 0.08)
      )

      root.style.setProperty('--intro-copy-y', `${introExit * 90}px`)
      root.style.setProperty('--intro-copy-opacity', String(1 - introExit))
      root.style.setProperty('--panel2-opacity', String(panel2Opacity))
      root.style.setProperty(
        '--panel2-y',
        `calc(-50% + ${-frame2.exit * 86 + (1 - frame2.enter) * 58}px)`
      )
      root.style.setProperty('--panel3-opacity', String(panel3Opacity))
      root.style.setProperty(
        '--panel3-y',
        `calc(-50% + ${-frame3.exit * 86 + (1 - frame3.enter) * 58}px)`
      )

      root.style.setProperty('--sights-opacity', String(sightsEnter))
      root.style.setProperty('--sights-controls-opacity', String(sightsControlsEnter))
      controls?.classList.toggle('is-ready', sightsControlsEnter > 0.5)
      root.style.setProperty(
        '--sights-visibility',
        sightsEnter > 0.01 ? 'visible' : 'hidden'
      )
      root.style.setProperty('--sights-y', '0px')
      root.style.setProperty('--sights-enter-x', `${(1 - sightsEnter) * 420}vw`)
      root.style.setProperty('--sights-scale', String(1 / backScale))
      root.style.setProperty('--sights-left', `${sightsParentLeft}px`)
      root.style.setProperty('--sights-top', `${sightsParentTop}px`)
      root.style.setProperty('--sights-screen-top', `${sightsScreenTop}px`)

      if (
        Math.abs(smoothScroll - targetScroll) > 0.08 ||
        Math.abs(mouseX - targetMouseX) > 0.001 ||
        Math.abs(mouseY - targetMouseY) > 0.001
      ) {
        requestTick()
      }
    }

    const requestTick = () => {
      if (rafPending) return
      rafPending = true
      rafId = requestAnimationFrame(update)
    }

    const onScroll = () => requestTick()
    const onResize = () => {
      syncShift(activeSightRef.current)
      requestTick()
    }
    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = e.clientX / window.innerWidth - 0.5
      targetMouseY = e.clientY / window.innerHeight - 0.5
      requestTick()
    }

    syncShift(activeSightRef.current)
    requestTick()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [syncShift])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="cinema-scroll"
      aria-label="Your Travels cinematic expedition story"
    >
      <div className="stage">
        <div className="world">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="scene-img sky-img" src={SCENE_ASSETS.sky} alt="" />

          <div className="back-stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="scene-img back-img back-four" src={SCENE_ASSETS.backFour} alt="" />

            <section className="sights-slider" aria-label="Featured destinations slider">
              <div
                ref={trackRef}
                className={`sights-track${isJumping ? ' is-jumping' : ''}`}
                onTransitionEnd={(e) => {
                  if (e.target === trackRef.current && e.propertyName === 'transform') {
                    normalizeSightSlider()
                  }
                }}
              >
                {[0, 1, 2].flatMap((setIndex) =>
                  sights.map((dest, cardIndex) => {
                    const index = setIndex * originalCount + cardIndex
                    const iconUrl = PIN_ICONS[cardIndex % PIN_ICONS.length]
                    const kicker = `${dest.region} · ${dest.experiences[0] ?? 'Expedition'}`

                    return (
                      <article
                        key={`${setIndex}-${dest.slug}`}
                        ref={(el) => {
                          cardRefs.current[index] = el
                        }}
                        className={`sight-card${activeSight === index ? ' is-active' : ''}`}
                        tabIndex={0}
                        role="button"
                        aria-label={`Open ${dest.name} card`}
                        onClick={() => handleCardActivate(index, dest.slug)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            handleCardActivate(index, dest.slug)
                          }
                        }}
                      >
                        <span className="sight-kicker">{kicker}</span>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="sight-pin" src={iconUrl} alt="" />
                        <h3>{dest.name}</h3>
                        <p>{dest.blurb}</p>
                      </article>
                    )
                  })
                )}
              </div>
            </section>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="scene-img back-img back-bazaar" src={SCENE_ASSETS.bazaar} alt="" />
          </div>

          <div ref={controlsRef} className="sights-controls" aria-label="Slider controls">
            <button
              type="button"
              className="sight-nav sight-prev"
              aria-label="Previous destination"
              onClick={() => moveSightSlider(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="sight-nav sight-next"
              aria-label="Next destination"
              onClick={() => moveSightSlider(1)}
            >
              →
            </button>
          </div>

          <h1 className="hero-title">
            <span className="block">YOUR</span>
            <span className="block">TRAVELS</span>
          </h1>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="scene-img splitframe-img splitframe-left"
            src={SCENE_ASSETS.splitLeft}
            alt=""
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="scene-img splitframe-img splitframe-right"
            src={SCENE_ASSETS.splitRight}
            alt=""
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="scene-img bridge-img" src={SCENE_ASSETS.bridge} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="scene-img frame-two-img" src={SCENE_ASSETS.frameTwo} alt="" />
          <div className="shade" />
          <div className="hero-top-scrim" aria-hidden="true" />
        </div>

        <section className="intro-copy" aria-label="Your Travels overview">
          <p>
            Handcrafted expeditions to Ladakh, Spiti Valley, Kedarnath, and beyond — built for slow
            mornings, high passes, and unforgettable crossings.
          </p>
          <div className="hero-tags" aria-label="Quick navigation">
            <a href="#packages">Explore Packages</a>
            <Link href="/destination">All Destinations</Link>
            <button
              type="button"
              onClick={() => openEnquiryPopup({ source: 'Website form' })}
            >
              Plan My Trip
            </button>
          </div>
        </section>

        <section
          className="story-panel story-panel-bridge"
          aria-label="Expedition craft details"
        >
          <h2>The journey is the compass.</h2>
          <p>
            From high Himalayan passes to sacred riverbanks, every route pairs local pace, vetted
            mountain stays, and end-to-end safety.
          </p>
          <dl className="facts">
            <div>
              <dt>{packageCount}+</dt>
              <dd>Curated expeditions across India</dd>
            </div>
            <div>
              <dt>{destinationCount}</dt>
              <dd>Iconic Himalayan &amp; island guides</dd>
            </div>
          </dl>
        </section>

        <section
          className="story-panel story-panel-bazaar"
          aria-label="Trip planning details"
        >
          <h2>Every detail stays close.</h2>
          <p>
            Local trip captains, permits, private vehicles, and riverside stays sit within a single
            plan — scroll on or jump straight to our trips.
          </p>
          <a href="#packages" className="note-button">
            <span aria-hidden="true">↗</span>
            <span>Browse popular packages</span>
          </a>
        </section>
      </div>
    </section>
  )
}
