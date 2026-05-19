import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice';


export const Product = ({id, title, image}) => {

    const dispatch = useDispatch();

  return (
    <div>
        <h3>{title}</h3>
        <img src={image} alt="" className='w-100' style={{height: '350px', objectFit:'cover'}}/>
        <br />
        <button 
        className='btn btn-warning'
        onClick={() => dispatch(addToCart({id, title, image}))}
        >
            Add To Cart
        </button>
    </div>
  )
}
