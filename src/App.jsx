import React, { useState } from 'react'


import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Pages
import Home from './Pages/Home'
import LearnMore from './Pages/LearnMore'
import SeeMore from './Pages/SeeMore'
import UserLogin from './Components/UserLogin/UserLogin'
const App = () => {
  const [playState, setPlayState] = useState(false)

  return (
    <BrowserRouter>
      <Routes>

        
        <Route
          path="/"
          element={
            <Home
              playState={playState}
              setPlayState={setPlayState}
            />
          }
        />

        {/* Learn More Page */}
        <Route path="/learn-more" element={ <SeeMore/>} />
        <Route path="/see-more" element={<LearnMore />} />
        <Route path="/student-login" element={<UserLogin />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
