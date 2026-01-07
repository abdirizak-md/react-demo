import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from 'react-redux'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import CounterApp from './pages/CounterApp.jsx'
import TodoApp from './pages/TodoApp.jsx'
import AddToCart from './pages/AddToCart.jsx'
import { store } from './store.js'
import WeatherApp from './pages/WeatherApp.jsx'
import SignIn from './pages/SignIn.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Pricing from './pages/Pricing.jsx'
import Card from './pages/Card.jsx'
import Portofolio from '../../Movies/src/pages/Portofolio.jsx'


const router = createBrowserRouter([
  {
  path: '/',
  element: <App />,

  children: [
    {
      path: '/couter-app',
      element: <CounterApp />
    },
    
    {
      path: '/todo-app',
      element: <TodoApp />
    },
    
    {
      path: '/addto-cart',
      element: <AddToCart />
    },
    
    {
      path: '/weather-app',
      element: <WeatherApp />
    },
    
    {
      path: '/signin',
      element: <SignIn />
    },
    
    {
      path: '/dashboard',
      element: <Dashboard />
    },
    
    {
      path: '/pricing',
      element: <Pricing />
    },
    
    {
      path: '/card',
      element: <Card />
    },
    
    {
      path: '/portfolio',
      element: <Portofolio />
    }
  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store }>
      <RouterProvider router={router}>
          <App />
      </RouterProvider>
    </Provider>
  </StrictMode>,
)
