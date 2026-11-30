import { Mail, Phone } from 'lucide-react'
import { business } from './config/business'

export default function App() {
  return (
    <main className="min-h-screen bg-[#f7f7f2] text-[#202722]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">{business.name}</span>
        <a className="rounded-full bg-[#202722] px-5 py-3 text-sm font-medium text-white" href={`tel:${business.phone}`}>
          Contact us
        </a>
      </header>
      <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 py-20">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#63766a]">
          Home cleaning & care · Hyderabad
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          A fresh start for the spaces you call home.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-[#5d665f]">
          Thoughtful home cleaning and maintenance services. Tell us what your space needs and our team will help you take the next step.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a className="inline-flex items-center gap-2 rounded-full bg-[#202722] px-6 py-4 font-medium text-white" href={`tel:${business.phone}`}>
            <Phone size={18} /> Call our team
          </a>
          <a className="inline-flex items-center gap-2 rounded-full border border-[#cbd1c9] px-6 py-4 font-medium" href={`mailto:${business.email}`}>
            <Mail size={18} /> Email us
          </a>
        </div>
      </section>
      <footer className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-[#dfe3dc] px-6 py-8 text-sm text-[#5d665f] md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} {business.name}</span>
        <span>{business.location}</span>
      </footer>
    </main>
  )
}
