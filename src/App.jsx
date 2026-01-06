import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import ParamComp from './components/ParamComp';
import Courses from './components/Courses';
import Users from './components/Users';
import NotFound from './components/NotFound';
import Contactus  from './components/Contactus';
import Profile from './components/Profile';
import Setting from './components/Setting';
import { createContext, useState } from 'react';
let router = createBrowserRouter(
  [
    {
      path:'/',
      element: <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:'/about',
      element: <div>
        <Navbar/>
        <About/>
      </div>
    },
    {
      path:'/contact',
      element: <div>
        <Navbar/>
        <Contactus/>
      </div>
    },
    {
      path:'/dashboard',
      element: 
      <div>
        <Navbar/>
        <Dashboard/>
      </div>,                                                     
        children: [
          {
            path:'courses',
            element: <Courses/>
          },
          {
            path:'users',
            element: <Users/>
          },
          {
            path:'profile',
            element: <Profile/>
          },
          {
            path:'setting',
            element: <Setting/>
          }
        ]
    },
    {
      path:'/:id',
      element: <div>
        <Navbar/>
        <ParamComp/>
      </div>
    },
    {
      path:'*',
      element : 
      <div>
        <Navbar/>
        <NotFound/>
      </div>
    }
  ]
)
let userContext = createContext();
function App() {
  let [data,setData] = useState({
    appName : "Portfolio App",
    name : "Mujtaba Sayyed",
    email : "mustafasayyed46@gmail.com"
  });
  return (
    <div> 
      <userContext.Provider value = {data}>
        <RouterProvider router = {router}/>        
      </userContext.Provider>
    </div>
      )
}

export default App
export {userContext};
