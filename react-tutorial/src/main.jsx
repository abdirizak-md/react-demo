import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import CalculatorApp from './pages/CalculatorApp.jsx'
import CounterApp from './pages/CounterApp.jsx'
import Post from './pages/Post.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import ToDoApp from './pages/ToDoApp.jsx'
import ColorPicker from './pages/ColorPicker.jsx'
import Forms from './pages/Forms.jsx'
import WeatherApp from './pages/WeatherApp.jsx'
import Hooks from './pages/Hooks.jsx'
import ThemeData from './pages/ThemeData.jsx'
import Posts from './pages/Posts.jsx'

const routers = createBrowserRouter([
  {
    path: '/',
    element: <App/>,

    children: [
      {
        path: '/',
        element: <CounterApp/>
      },

      {
        path: '/todo-app',
        element: <ToDoApp/>
      },

      {
        path: '/calculator-app',
        element: <CalculatorApp/>
      },

      {
        path: '/post',
        element: <Post/>
      },

      {
        path: '/sign-in',
        element: <SignIn/>
      },

      {
        path: '/sign-up',
        element: <SignUp/>
      },

      {
        path: '/color-picker',
        element: <ColorPicker/>
      },

      {
        path: '/forms',
        element: <Forms/>
      },

      {
        path: '/weather-app',
        element: <WeatherApp/>
      },

      {
        path: '/hooks',
        element: <Hooks/>
      },
      
      {
        path: '/theme-data',
        element: <ThemeData/>
      },
      
      {
        path: '/posts',
        element: <Posts/>
      },
      
    ]

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routers}/>
  </StrictMode>,
)
