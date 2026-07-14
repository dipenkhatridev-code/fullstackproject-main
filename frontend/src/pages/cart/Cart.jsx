import { useDispatch, useSelector } from 'react-redux'
import { remove } from '../../redux/features/cartSlice';
import { createOrder } from '../../services/order.services';
import { useNavigate } from 'react-router';

const Cart = () => {
  const cart = useSelector((state) => state.cart.cartItems) || JSON.parse(localStorage.getItem("cart") || "[]");
  
  
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const total_amount = cart.reduce((total, item) => {return total + item.price * item.quantity}, 0);

  const handlePayment = async () => {
    const foods = cart.map((food) => ({
      foodId: food._id,
      quantity: food.quantity,
    }));
    const res = await createOrder(foods)
    if(res.success){
      navigate("/payment",{state:{total_amount, transaction_uuid: res?.order?._id}});
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Shopping Cart</h1>

      {cart.length > 0 ? (
        <div className="space-y-4">
          {cart.map((item) => (
            <div 
              key={item._id || item.name} 
              className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                />
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-emerald-600 font-medium mt-1">Rs {item.price}</p>
                </div>
              </div>
              
              {/* Quantity Controls & Remove Button */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                  <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-200 hover:text-gray-800 transition font-bold rounded-l-lg">
                    -
                  </button>
                  <span className="px-4 font-semibold text-gray-800 min-w-10 text-center">
                    {item.quantity}
                  </span>
                  <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-200 hover:text-gray-800 transition font-bold rounded-r-lg">
                    +
                  </button>
                </div>

                <button onClick={() => dispatch(remove(item._id))} className="text-sm font-medium text-red-500 hover:text-red-700 transition duration-150 ease-in-out px-3 py-2 hover:bg-red-50 rounded-lg">
                  Remove
                </button>
              </div>
            </div>
          ))}
          
          {/* Optional: Cart Summary Footer */}
          <div className="mt-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-end">
            <div classname="text-right">
              <span className="text-gray-600 mr-2">Total Items:</span>
              <span className="text-xl font-bold text-gray-800 ">{cart.length}</span>
              <span className="text-gray-600 mr-2 ml-4">Total Amount:</span>
              <span className="text-xl font-bold text-gray-800 ">Rs {total_amount}</span>
            </div>
            <button onClick={handlePayment} className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-xl active:scale-95 transition shadow-md shadow-emerald-100">
              Proceed to Checkout
            </button>
          </div>
          
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 bg-white rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-lg font-medium">Your cart is currently empty.</p>
          <button className="mt-4 text-emerald-600 font-semibold hover:underline">
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  )
}

export default Cart