import { useDispatch, useSelector } from "react-redux"
import { removeFromCart } from "../redux/cartSlice";

export const Checkout = () => {

    const cartItems = useSelector((store) => store.cart.cart)
    const dispatch = useDispatch();

  return (
    <div>
        <h2>Cart Items</h2>
        {
            cartItems.map((item) => {
                return (
                 <div className="d-flex align-items-center">
                    <img style={{width:'200px', height:'200px'}} className="m-2" src={item.image} alt="" />
                    <div>
                        <h4>{item.title}</h4>
                        <button
                         onClick={() => dispatch(removeFromCart({id: item.id}))}
                         className="btn btn-danger btn-sm">
                            Remove
                        </button>
                    </div>
                 </div>
                )
            })
        }
    </div>
  )
}
