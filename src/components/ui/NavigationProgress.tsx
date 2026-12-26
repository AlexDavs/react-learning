import { useNavigation } from 'react-router'

export function NavigationProgress() {
    const navigation = useNavigation()

    const isNavigating = navigation.state !== 'idle'

    if (!isNavigating) {
        return null
    }

    return (
        <div
            role="status"
            aria-label="Загрузка страницы"
            className="bg-gold-light/30 pointer-events-none fixed inset-x-0 top-0 z-[200] h-0.5 overflow-hidden"
        >
            <div className="animate-navigation-progress bg-gold-dark h-full w-1/3 motion-reduce:animate-none" />
        </div>
    )
}
