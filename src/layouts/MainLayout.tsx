import { Outlet } from 'react-router'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { NavigationProgress } from '@/components/ui/NavigationProgress'

export function MainLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <NavigationProgress />
            <Header />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}
