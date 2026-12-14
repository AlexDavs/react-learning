interface NavigationItem {
    label: string
    path: string
}

export const navigationItems: NavigationItem[] = [
    { label: 'Каталог', path: '/catalog' },
    { label: 'Коллекции', path: '/collections' },
    { label: 'О бренде', path: '/about' },
    { label: 'Услуги', path: '/services' },
    { label: 'Подарки', path: '/gifts' },
    { label: 'Контакты', path: '/contacts' },
]
