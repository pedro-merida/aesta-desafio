import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className='flex bg-gray-100 h-full'>
      {/* sidebar */}
      <Sidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* main content */}
      <MainContent 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

    </div>
  )
}

export default App
