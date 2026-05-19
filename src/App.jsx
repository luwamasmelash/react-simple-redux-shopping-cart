import React from 'react'
import { Home } from './pages/Home'
import { Provider } from 'react-redux'
import store from './redux/store'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import { Checkout } from './pages/Checkout'

export const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
         <Routes>
           <Route path='/' element={<Home />} />
           <Route path='/checkout' element={<Checkout />} />
         </Routes>
      </BrowserRouter>
    </Provider>
  )
}
