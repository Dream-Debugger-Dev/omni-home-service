import { QuickContact } from './components/layout/QuickContact'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { TopBar } from './components/layout/TopBar'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <div className="site-shell">
      <TopBar />
      <SiteHeader />
      <HomePage />
      <SiteFooter />
      <QuickContact />
    </div>
  )
}
