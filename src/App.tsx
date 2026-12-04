import { useState } from 'react'
import './App.css'
import Searchicon from './components/search'
import Hero from './components/hero'

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div>
      <Searchicon searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <Hero searchTerm={searchTerm} />
    </div>
  )
}

export default App
