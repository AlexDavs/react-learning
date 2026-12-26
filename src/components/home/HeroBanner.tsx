import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { VideoModal } from '@/components/ui/VideoModal'
import { heroSlides } from '@/data/heroSlides'

const SLIDE_INTERVAL = 6000

export function HeroBanner() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [isVideoOpen, setIsVideoOpen] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [canLoadRemainingImages, setCanLoadRemainingImages] = useState(false)

    const touchStart = useRef<number | null>(null)

    const slide = heroSlides[activeIndex]
    const totalSlides = heroSlides.length

    // Automatic slide switching
    useEffect(() => {
        if (totalSlides < 2 || isHovered || isVideoOpen) {
            return
        }

        const timer = window.setTimeout(() => {
            setActiveIndex((previous) => (previous + 1) % totalSlides)
        }, SLIDE_INTERVAL)

        return () => window.clearTimeout(timer)
    }, [activeIndex, totalSlides, isHovered, isVideoOpen])

    // Next slide
    const nextSlide = () => {
        setActiveIndex((previous) => (previous + 1) % totalSlides)
    }

    // Previous slide
    const previousSlide = () => {
        setActiveIndex((previous) => (previous - 1 + totalSlides) % totalSlides)
    }

    // Format slide number
    const formatNumber = (value: number) => {
        return String(value).padStart(2, '0')
    }

    return (
        <>
            <section
                aria-label="Ювелирные коллекции"
                className="relative isolate h-[570px] touch-pan-y overflow-hidden bg-[#0c0b09] bg-[radial-gradient(ellipse_at_18%_9%,#39342e,transparent_37%)] text-white md:h-[clamp(400px,31.6vw,700px)]"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={(event) => {
                    touchStart.current = event.touches[0].clientX
                }}
                onTouchEnd={(event) => {
                    if (touchStart.current === null) {
                        return
                    }

                    const distance = event.changedTouches[0].clientX - touchStart.current

                    if (distance < -55) {
                        nextSlide()
                    } else if (distance > 55) {
                        previousSlide()
                    }

                    touchStart.current = null
                }}
                onTouchCancel={() => {
                    touchStart.current = null
                }}
            >
                {/* Background images */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[335px] overflow-hidden mask-[linear-gradient(black_70%,transparent)] md:inset-y-0 md:right-0 md:left-[39%] md:h-full md:mask-[linear-gradient(90deg,transparent,black_15%,black_86%,transparent)] xl:right-[14%] xl:left-[40%]"
                >
                    {heroSlides.map((item, index) => {
                        if (index !== 0 && index !== activeIndex && !canLoadRemainingImages) {
                            return null
                        }

                        return (
                            <img
                                key={item.id}
                                src={item.image}
                                alt=""
                                loading="eager"
                                fetchPriority={index === 0 ? 'high' : 'low'}
                                decoding={index === 0 ? 'auto' : 'async'}
                                onLoad={
                                    index === 0 ? () => setCanLoadRemainingImages(true) : undefined
                                }
                                onError={(event) => {
                                    event.currentTarget.style.visibility = 'hidden'

                                    if (index === 0) {
                                        setCanLoadRemainingImages(true)
                                    }
                                }}
                                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none ${
                                    activeIndex === index ? 'opacity-100' : 'opacity-0'
                                }`}
                            />
                        )
                    })}
                </div>

                {/* Slide content */}
                <div
                    aria-live="polite"
                    className="absolute inset-x-[5%] bottom-[60px] md:top-1/2 md:right-auto md:bottom-auto md:-translate-y-1/2 xl:left-[8.8%]"
                >
                    <p className="text-[11px] tracking-[0.18em] text-[#e0b779] uppercase">
                        {slide.subtitle}
                    </p>

                    <h1 className="font-display my-4 text-[clamp(29px,8.4vw,44px)] leading-[1.1] tracking-[0.015em] uppercase md:text-[clamp(38px,4.7vw,105px)]">
                        {slide.title} <span className="text-[#e0b779]">{slide.accent}</span>
                    </h1>

                    <p className="mb-6 text-sm leading-relaxed whitespace-pre-line md:text-[clamp(15px,1.12vw,22px)]">
                        {slide.description}
                    </p>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-2 md:gap-4">
                        <Link
                            to={slide.path}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#cda268] via-[#f1d4a0] to-[#c79960] px-4 text-xs text-[#21150b] hover:brightness-110 md:px-6 md:text-sm"
                        >
                            {slide.buttonLabel}

                            <Icon name="arrow" size={19} />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setIsVideoOpen(true)}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/60 px-4 text-xs hover:bg-white/10 md:px-6 md:text-sm"
                        >
                            <span className="rounded-full border border-white p-1">
                                <Icon name="play" size={13} />
                            </span>
                            Смотреть видео
                        </button>
                    </div>
                </div>

                {/* Brand values */}
                <aside className="border-gold-light/40 absolute top-[41%] right-[3.5%] hidden border-l pl-4 text-[clamp(9px,0.74vw,14px)] leading-relaxed tracking-[0.18em] text-[#eddfce] uppercase xl:block">
                    Красота
                    <br />
                    Вдохновение
                    <br />
                    Гармония
                    <br />
                    Навсегда
                </aside>

                {/* Slide indicators */}
                <div className="absolute bottom-3 left-[5%] flex xl:left-[8.8%]">
                    {heroSlides.map((item, index) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Слайд ${index + 1}`}
                            aria-pressed={activeIndex === index}
                            className="flex h-11 items-center px-1"
                        >
                            <span
                                className={`h-0.5 w-7 transition-colors md:w-9 ${
                                    activeIndex === index ? 'bg-gold-light' : 'bg-white/30'
                                }`}
                            />
                        </button>
                    ))}
                </div>

                {/* Next slide */}
                <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Следующий слайд"
                    className="hover:text-gold-light absolute right-[4%] bottom-3 flex h-11 items-center gap-3 text-xs tracking-widest"
                >
                    {formatNumber(activeIndex + 1)} / {formatNumber(totalSlides)}
                    <Icon name="arrow" size={22} />
                </button>
            </section>

            <VideoModal
                isOpen={isVideoOpen}
                onClose={() => setIsVideoOpen(false)}
                src="/media/videos/collection.mp4"
            />
        </>
    )
}
