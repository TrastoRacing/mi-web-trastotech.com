import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { CurrentProject } from '@/components/current-project'
import { Homelab } from '@/components/homelab'
import { TechStack } from '@/components/tech-stack'
import { Contact, SiteFooter } from '@/components/contact'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <CurrentProject />
        <Homelab />
        <TechStack />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
