
import './App.css'
import Login from './component/Login'
import Profile from './component/Profile'
import Signup from './component/Signup'
import Welcome from './component/Welcome'
import {Routes, Route} from "react-router-dom"

function App() {
  

  return (
    <>
     <div className=''>
        <Routes>
          <Route path="/" element={<Welcome/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signUp" element={<Signup/>}/>
          <Route path="/profile" element={<Profile/>}/>
        </Routes>
       
     </div>
    </>
  )
}

export default App
