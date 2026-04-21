import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {useRoutes, Routes, Route} from 'react-router-dom'
import AuthPage from './pages/auth/Auth'
import Todos from './pages/todos/Todos'
import NotFound from './pages/notfound/NotFound'
import HomePage from './pages/home/HomePage'

function App() {
  function CustomRoutes(){
    const route = useRoutes([
      {
        path: '/',
        element: <HomePage/>
      },
      {
        path: '/auth',
        element: <AuthPage/>
      },
      {
        path: '/todos',
        element: <Todos/>,
      },
      {
        path: '*',
        element: <NotFound/>
      }
    ])  
    return route
  }
  return (
    <>
      <CustomRoutes/>
    </>
  )
}

export default App
