import { I18nProvider } from "./components/I18nContext.jsx"
import CustomCursor from "./components/CustomCursor.jsx"
import ScrollProgress from "./components/ScrollProgress.jsx"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Services from "./components/Services.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"

function App() {
  return (
    <I18nProvider>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  )
}

export default App
