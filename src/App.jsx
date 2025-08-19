import {lazy, Suspense} from "react";
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
const Dashboard   = lazy(()=>import('./components/Dashboard'))
const  Landing  = lazy(()=>import('./components/Landing'))


function App() {
   

  return (
    <div> 
      
      <BrowserRouter>  
      <AppBar/>
        <Routes>
              <Route path='/dashboard' element={<Suspense fallback={"loading..."}>{<Dashboard/>}</Suspense>}></Route>
              <Route path="/" element={<Suspense fallback={"loading..."}>{<Landing />}</Suspense>} />

        </Routes>
    </BrowserRouter>
    </div>
    
  )
}

function AppBar(){
  const navigate=useNavigate(); 
  return <div>
       <div >
        <button onClick={()=>{
          // Method 1: window.location.href="/"
          //Method 2 : useNavigate
          navigate("/");
        }}>Landing Page</button>
        <button onClick={()=>{
          // Method 2: window.location.href="/dashboard"
          navigate("/dashboard");
        }}>Dashboard</button>
      </div>
  </div>
}

export default App
