import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Router from './routers/Router'
import { Provider } from 'react-redux'
import Store from './redux/Store'

function App() {
  
  return (
    <Provider store={Store}>
    <Router/>
    </Provider>
  )
}

export default App
