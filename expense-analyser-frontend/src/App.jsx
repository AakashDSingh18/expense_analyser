import React from 'react'
import Login from './components/login'

const App = () => {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: '#120F17' }}>
      {/* <div className="text-xl font-semibold text-blue-600">App</div> */}
      <Login />
    </div>
  )
}

export default App
