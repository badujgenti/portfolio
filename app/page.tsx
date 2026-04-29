import ScrollyCanvas from '@/components/ScrollyCanvas'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <ScrollyCanvas />
      <About />
      <Projects />
      <Footer />
    </main>
  )
}
