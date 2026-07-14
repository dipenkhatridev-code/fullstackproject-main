import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteFood, getFoods } from '../services/food.services'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'

const FoodManagement = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["foods"],
    queryFn: getFoods,
  })

  const queryClient = useQueryClient()

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteFood(id),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries(["foods"])
    },
    onError: (error) => {
      toast.error(error)
    }
  })

  const navigate = useNavigate()

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  // 2. Error State
  if (isError) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg max-w-xl mx-auto text-center my-8">
        <p className="font-semibold">Oops! Something went wrong.</p>
        <p className="text-sm mt-1">Failed to load food items. Please try again later.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Food Management</h2>
          <p className="text-sm text-gray-500 mt-1">Manage items, images, descriptions, pricing, and categories.</p>
        </div>
        <button onClick={()=>{
          navigate('/admin/add-food')
        }} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm">
          Add New Food
        </button>
      </div>

      {/* Content Conditionals */}
      {data?.foods?.length > 0 ? (
        <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm bg-white">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-600">
              <tr>
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
              {data.foods.map((food) => (
                <tr key={food._id} className="hover:bg-gray-50 transition-colors">
                  {/* Image Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {food.image ? (
                      <img 
                        src={food.image} 
                        alt={food.name} 
                        className="h-12 w-12 rounded-lg object-cover border border-gray-200 shadow-sm"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400">
                        {/* Placeholder Food Icon */}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 002-2H4a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {food.name}
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate text-gray-500">
                    {food.description}
                  </td>
                  <td className="px-6 py-4 font-mono text-gray-900">
                    ${food.price}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {food.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex space-x-3">
                      <button onClick={()=>{
                        navigate('/admin/edit-food', {state: food})
                      }} className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors">
                        Edit
                      </button>
                      <button onClick={() => {
                        deleteMutation.mutate(food._id)
                      }} className="text-red-600 hover:text-red-900 font-medium transition-colors">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl bg-white">
          <p className="text-gray-500 text-base">No foods available.</p>
        </div>
      )}
    </div>
  )
}

export default FoodManagement