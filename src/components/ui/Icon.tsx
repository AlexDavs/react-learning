import type { SVGProps } from 'react'

const iconPaths = {
    arrow: 'M3 12h17m-6-6 6 6-6 6',
    heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    user: 'M15.5 6a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM4 21v-3a8 8 0 0 1 16 0v3Z',
    bag: 'M4 7h16l2 14H2L4 7ZM8 8V6a4 4 0 0 1 8 0v2',
    menu: 'M3 6h18M3 12h18M3 18h18',
    close: 'm5 5 14 14M5 19 19 5',
    play: 'm7 3 14 9-14 9Z',
    gem: 'M6 3h12l4 6-10 13L2 9l4-6ZM2 9h20M6 3l3 6 3 13 3-13 3-6',
    shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-10 3 3 5-6',
    truck: 'M1 4h14v13H1ZM15 9h4l4 4v4h-8M5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    gift: 'M3 8h18v4H3ZM5 12v10h14V12M12 8v14M12 8H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z',
    phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2.1L7.7 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.6l3 .5a2 2 0 0 1 2 2.3Z',
    mail: 'M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm-1 2 10 7L22 6',
    location: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
    clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
} as const

export type IconName = keyof typeof iconPaths

interface IconProps extends SVGProps<SVGSVGElement> {
    name: IconName
    size?: number
}

export function Icon({ name, size = 24, ...props }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.35}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            <path d={iconPaths[name]} />
        </svg>
    )
}
