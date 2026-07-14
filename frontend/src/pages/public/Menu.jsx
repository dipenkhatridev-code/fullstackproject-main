import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getFoods } from '../../services/food.services';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { add } from '../../redux/features/cartSlice';

const Menu = () => {
    const { data, isPending, isError, error } = useQuery({
        queryKey: ['foods'], // Wrapped in an array for TanStack Query v5 compliance
        queryFn: getFoods,
        // Optional: Safe place to trigger side-effects like toast notifications on fresh data
        select: (fetchedData) => {
            if (fetchedData?.message) {
                // Using a slight timeout or checking if already toasted prevents react render conflicts
                toast.success(fetchedData.message, { id: 'fetch-success' });
            }
            return fetchedData;
        }
    });

    const navigate = useNavigate();

    const items = useSelector((state) => state.cart.cartItems); // Access cart state if needed for conditional rendering or logic
    console.log(items);

     useEffect(() => {
        if(items){
            localStorage.setItem("cart", JSON.stringify(items));
        }
      }, [items]);
    const dispatch = useDispatch();

    if (isPending) {
        return (
            <div className="flex justify-center items-center min-h-100">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="max-w-md mx-auto my-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center">
                <p className="font-semibold">Something went wrong!</p>
                <p className="text-sm opacity-90">{error?.message || 'Failed to fetch menu items.'}</p>
            </div>
        );
    }

    const foods = data?.foods || [];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-2">Our Menu</h1>
            
            {foods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {foods.map((food) => (
                        <div 
                            key={food._id} // Always add a unique key for map items
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
                        >
                            {/* Image Container */}
                            <div className="h-48 w-full overflow-hidden bg-gray-100 relative">
                                <img 
                                onClick={() => navigate(`/menu/${food._id}`)}
                                    src={food.image} 
                                    alt={food.name} 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                    {food.category}
                                </span>
                            </div>

                            {/* Content Container */}
                            <div className="p-5 flex flex-col grow">
                                <h2 className="text-xl font-bold text-gray-900 mb-2 truncate">
                                    {food.name}
                                </h2>
                                
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4 grow">
                                    {food.description}
                                </p>
                                
                                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                                    <span className="text-2xl font-extrabold text-orange-600">
                                        ${food.price}
                                    </span>
                                    <button 
                                        onClick={() => dispatch(add(food))}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p className="text-gray-500 text-lg">No delicious foods found right now.</p>
                </div>
            )}
        </div>
    );
};

export default Menu;