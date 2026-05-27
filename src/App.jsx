import { Suspense, useState } from 'react'
import './App.css'
import Banner from './components/Hompage/Banner'
import Navbar from './components/Navbar/Navbar'
import PlatformHighlights from './components/Hompage/PlatformHighlights'
import Players from './components/Players/Players'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

const fetchPlayer = async () => {
  const res = await fetch('/data.json')
  return res.json();
}

function App() {

  const playersPromise = fetchPlayer();
  const [coin, setCoin] = useState(50000000)
  return (
    <div className='min-h-screen font-inter overflow-x-hidden selection:bg-[#CCFF00] selection:text-black'>
     <header>
        <Navbar coin={coin}></Navbar>
        <Banner></Banner>
     </header>
     <main>
        <PlatformHighlights />
        <Suspense fallback={
          <div className="flex justify-center items-center py-20">
            <span className="w-12 h-12 border-4 border-[#CCFF00] border-t-transparent rounded-full animate-spin"></span>
          </div>
        }>
          <Players playersPromise={playersPromise} coin={coin} setCoin={setCoin} ></Players>
        </Suspense>
        <Contact></Contact>
     </main>
     <Footer />
    </div>
  )
}

export default App
