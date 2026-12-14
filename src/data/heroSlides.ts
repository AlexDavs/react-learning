interface HeroSlide {
    id: number
    subtitle: string
    title: string
    accent: string
    description: string
    image: string
    path: string
    buttonLabel: string
}

export const heroSlides: HeroSlide[] = [
    {
        id: 1,
        subtitle: 'Эксклюзивные украшения',
        title: 'Золотой',
        accent: 'Дар',
        description: 'Больше, чем украшения —\nэто ваши особенные моменты',
        image: '/media/images/banner.webp',
        path: '/catalog',
        buttonLabel: 'Перейти в каталог',
    },
    {
        id: 2,
        subtitle: 'Коллекция',
        title: 'Грани',
        accent: 'света',
        description: 'Кольца и браслеты\nс бриллиантами.',
        image: '/media/images/photo-62.webp',
        path: '/collections/classic',
        buttonLabel: 'Смотреть коллекцию',
    },
    {
        id: 3,
        subtitle: 'Коллекция',
        title: 'Золотая',
        accent: 'нить',
        description: 'Тонкие линии\nи сияние камней.',
        image: '/media/images/photo-63.webp',
        path: '/collections/tender',
        buttonLabel: 'Смотреть коллекцию',
    },
]
