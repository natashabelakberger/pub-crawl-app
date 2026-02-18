import { Routes, Route } from 'react-router-dom'
import SplashPage from './SplashPage'
import SignUp from './SignUp'
import SignIn from './SignIn'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
    </Routes>
  )
}

export default App