import { HeroBanner } from '@/components/home/HeroBanner'
import { Categories } from '@/components/home/Categories'
import { NewArrivals } from '@/components/home/NewArrivals'
import { Collections } from '@/components/home/Collections'
import { WeddingBanner } from '@/components/home/WeddingBanner'
import { Advantages } from '@/components/home/Advantages'

export function HomePage() {
    return (
        <>
            <HeroBanner />
            <Categories />
            <NewArrivals />
            <Collections />
            <WeddingBanner />
            <Advantages />
        </>
    )
}
