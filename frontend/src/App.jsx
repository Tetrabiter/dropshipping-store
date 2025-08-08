import Header from "./components/Header"
import CTA from "./components/CTA"
import Catalog from "./components/Catalog"

function App() {

  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <div className='w-[98%] h-[94%] bg-gray-400 rounded-xl'>
        <Header />
        <CTA />
        <Catalog />
      </div>
    </div>
  )
}

export default App
