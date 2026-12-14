interface FooterLink {
    label: string
    path: string
}

interface FooterGroup {
    title: string
    links: FooterLink[]
}

export const footerNavigation: FooterGroup[] = [
    {
        title: 'Каталог',
        links: [
            { label: 'Кольца', path: '/catalog/rings' },
            { label: 'Серьги', path: '/catalog/earrings' },
            { label: 'Колье', path: '/catalog/necklaces' },
            { label: 'Браслеты', path: '/catalog/bracelets' },
            {
                label: 'Обручальные кольца',
                path: '/catalog/wedding-rings',
            },
            {
                label: 'Мужские украшения',
                path: '/catalog/mens-jewelry',
            },
        ],
    },
    {
        title: 'Покупателям',
        links: [
            { label: 'Доставка и оплата', path: '/delivery' },
            { label: 'Возврат и обмен', path: '/returns' },
            { label: 'Гарантия', path: '/warranty' },
            { label: 'Размеры колец', path: '/ring-sizes' },
            { label: 'Уход за украшениями', path: '/jewelry-care' },
            { label: 'Частые вопросы', path: '/faq' },
        ],
    },
    {
        title: 'Ювелирный дом',
        links: [
            { label: 'О бренде', path: '/about' },
            { label: 'Коллекции', path: '/collections' },
            { label: 'Услуги', path: '/services' },
            { label: 'Подарки', path: '/gifts' },
            { label: 'Контакты', path: '/contacts' },
        ],
    },
]
