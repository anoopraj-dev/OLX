
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Details from './pages/Details'
import UserProfile from './pages/UserProfile'
import SellPage from './pages/SellPage'

const App = () => {
  return (
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/details/:id' element={<Details/>}/>
      <Route path='/profile' element={<UserProfile/>}/>
      <Route path='/sell' element= {<SellPage/>}/>


     </Routes>
  )
}

export default App

