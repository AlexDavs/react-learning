import { Link } from 'react-router'

interface LogoProps {
    variant?: 'light' | 'dark'
}

export function Logo({ variant = 'light' }: LogoProps) {
    const isDark = variant === 'dark'

    return (
        <Link
            to="/"
            aria-label="Золотой Дар — главная страница"
            className="inline-flex shrink-0 flex-col items-center gap-1 whitespace-nowrap"
        >
            <svg
                viewBox="0 0 44 38"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.35}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`h-6 w-8 ${isDark ? 'text-gold-light' : 'text-gold'}`}
            >
                <path d="M22 35C9 34 5 27 5 15c11 0 18 7 17 20Zm0 0c13-1 17-8 17-20-11 0-18 7-17 20Zm0 0C9 21 15 11 22 3c7 8 13 18 0 32Z" />
            </svg>

            <span
                className={`font-display text-lg leading-none tracking-[2px] sm:text-[24px] 2xl:text-[26px] ${
                    isDark ? 'text-white' : 'text-foreground'
                }`}
            >
                ЗОЛОТОЙ ДАР
            </span>

            <span
                className={`text-[9px] leading-none tracking-[2px] sm:text-[10px] sm:tracking-[3.5px] ${
                    isDark ? 'text-gold-light' : 'text-gold-dark'
                }`}
            >
                ЮВЕЛИРНЫЙ ДОМ
            </span>
        </Link>
    )
}
