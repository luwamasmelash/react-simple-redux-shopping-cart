import React from 'react'
import { useSelector } from 'react-redux'
import { Product } from '../components/Product';
import { Link } from 'react-router-dom';


export const Home = () => {
    const cartItems = useSelector((state) => state.cart.cart);


  return (
    <div className='w-100 d-flex flex-column'>
        <div className='d-flex justify-content-between px-4 bg-dark text-white'>
            <h2>Code</h2>
            <Link to='/checkout'><h4>Cart<small>{cartItems.length}</small></h4></Link>
        </div>
        <div className='container d-flex flex-wrap mt-5'>
            <div className='border w-50'>
                <Product
                   id='1'
                   title="An electronic mouse"
                   image="https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop"
                 />
            </div>
            <div className='border w-50'>
                <Product
                   id='2'
                   title="Wireless Keyboard"
                   image="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop"
                 />
            </div>
            <div className='border w-50'>
                <Product
                   id='3'
                   title="Wireless Headset for gamer"
                   image="https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg"
                 />
            </div>
        </div>
    </div>
  )
}
