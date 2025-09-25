
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Registration from './Registration'

function App() {

  return (
    <>
      <Routes>

        <Route path='' element={<Registration/>}/>
      </Routes>
      
    </>
  )
}

export default App
