import { HeroBanner } from '@/components/home/HeroBanner'
import { Categories } from '@/components/home/Categories'
import { NewArrivals } from '@/components/home/NewArrivals'
import { Collections } from '@/components/home/Collections'
import { WeddingBanner } from '@/components/home/WeddingBanner'
import { Advantages } from '@/components/home/Advantages'
import { Seo } from '@/components/seo/Seo'
import { OrganizationSeo } from '@/components/seo/OrganizationSeo'
import { WebsiteSeo } from '@/components/seo/WebsiteSeo'

export function HomePage() {
    return (
        <>
            <Seo />

            <OrganizationSeo />

            <WebsiteSeo />

            <HeroBanner />
            <Categories />
            <NewArrivals />
            <Collections />
            <WeddingBanner />
            <Advantages />
        </>
    )
}
