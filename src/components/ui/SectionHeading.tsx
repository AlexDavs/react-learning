import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'

interface SectionHeadingProps {
    title: string
    linkTo?: string
    linkLabel?: string
}

export function SectionHeading({ title, linkTo, linkLabel }: SectionHeadingProps) {
    return (
        <div className="border-border mb-6 flex items-center justify-between gap-4 border-b pb-4">
            <h2 className="font-display text-foreground text-2xl md:text-3xl">{title}</h2>

            {linkTo && linkLabel && (
                <Link
                    to={linkTo}
                    className="text-gold-dark hover:text-gold inline-flex items-center gap-2 text-sm"
                >
                    {linkLabel}

                    <Icon name="arrow" size={18} />
                </Link>
            )}
        </div>
    )
}
