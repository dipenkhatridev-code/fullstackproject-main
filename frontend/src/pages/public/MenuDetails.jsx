import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router'; // useNavigate to handle back action
import { getFood } from '../../services/food.services';

const MenuDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isPending, isError } = useQuery({
        queryKey: ['food', id],
        queryFn: () => getFood(id),
        enabled: !!id, // Only fetch if id is available
    });

    if (isPending) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="max-w-md mx-auto mt-10 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center">
                <p className="font-semibold">Something went wrong while fetching the details.</p>
                <button onClick={() => navigate(-1)} className="mt-4 text-sm underline text-red-600 block mx-auto">
                    Go Back
                </button>
            </div>
        );
    }

    // Safely extract food object from data
    const food = data?.food;

    if (!food) {
        return <div className="text-center mt-10 text-gray-500">No food data found.</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <button 
                    onClick={() => navigate(-1)}
                    className="mb-6 flex items-center text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors"
                >
                    ← Back to Menu
                </button>

                {/* Main Split Layout Card */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
                    
                    {/* Left: Image Panel */}
                    <div className="relative h-64 md:h-auto min-h-75 bg-gray-100">
                        <img 
                            src={food.image} 
                            alt={food.name} 
                            className="w-full h-full object-cover"
                        />
                        <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                            {food.category}
                        </span>
                    </div>

                    {/* Right: Content Panel */}
                    <div className="p-6 md:p-10 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start gap-4 mb-4">
                                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                                    {food.name}
                                </h1>
                                <span className="text-2xl font-black text-orange-600 whitespace-nowrap">
                                    Rs. {food.price}
                                </span>
                            </div>

                            <hr className="border-gray-100 my-4" />

                            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                                Description
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                {food.description}
                            </p>
                        </div>

                        {/* Actions & Footer Metadata */}
                        <div className="space-y-4 pt-4 border-t border-gray-100">
                            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-md shadow-orange-500/10">
                                Add to Order
                            </button>
                            
                            <div className="flex justify-between text-[11px] text-gray-400 font-mono">
                                <span>ID: {food._id}</span>
                                <span>Added: {new Date(food.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MenuDetails;