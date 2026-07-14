import { useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { editFood } from '../../services/food.services'
import toast from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router'

const EditFood = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()

  // Grab the food object passed via React Router navigation state
  const food = location?.state

  // State management for form data (initialized with existing food data)
  const [formData, setFormData] = useState({
    name: food?.name || '',
    description: food?.description || '',
    price: food?.price || '',
    category: food?.category || '',
    image: food?.image || null
  })

  // State for image file preview layout (initialized with existing image URL)
  const [imagePreview, setImagePreview] = useState(food?.image || null)

  // Memory cleanup effect for local Blob URLs generated during new selections
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))
      setImagePreview(URL.createObjectURL(file))
    }
  }

  // TanStack Mutation Setup for Updating
  const editMutation = useMutation({
    mutationFn: (data) => {
      return editFood(food?._id, data)
    },
    onSuccess: (data) => {
      console.log("Food updated successfully")
      toast.success(data?.message || "Food updated!")
      // Invalidate the cache to trigger a background refetch
      queryClient.invalidateQueries({ queryKey: ["foods"] })
      navigate('/admin/food-management')
    },
    onError: (error) => {
      console.error("Mutation failed: ", error)
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!food?._id) {
      toast.error("Missing food item reference.")
      return
    }

    const submissionData = new FormData()
    submissionData.append('name', formData.name)
    submissionData.append('description', formData.description)
    submissionData.append('price', formData.price)
    submissionData.append('category', formData.category)
    
    // Only append the image if the user picked a new file
    if (formData.image instanceof File) {
      submissionData.append('image', formData.image)
    }

    editMutation.mutate(submissionData)
  }

  const handleCancel = () => {
    navigate('/admin/food-management')
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="border-b border-gray-100 pb-4 mb-6">
        <h2 className="text-xl font-bold text-gray-900">Edit Food Item</h2>
        <p className="text-sm text-gray-500 mt-1">Modify details below to update this global menu entry.</p>
      </div>

      {editMutation.isError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
          Failed to update food item. Please try again.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
          <input 
            type="text" id="name" name="name"
            value={formData.name} onChange={handleChange}
            placeholder="e.g., Spicy Pepperoni Pizza" required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
          />
        </div>

        <div>
          <label htmlFor="desc" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea 
            id="desc" name="description" rows="3"
            value={formData.description} onChange={handleChange}
            placeholder="Describe ingredients..." required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900 resize-none"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
            <input 
              type="number" id="price" name="price" step="0.01" min="0"
              value={formData.price} onChange={handleChange}
              placeholder="0.00" required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900 font-mono"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              id="category" name="category"
              value={formData.category} onChange={handleChange} required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm text-gray-700 bg-white"
            >
              <option value="" disabled>Select a category</option>
              <option value="Pizza">Pizza</option>
              <option value="Burgers">Burgers</option>
              <option value="Appetizers">Appetizers</option>
              <option value="Beverages">Beverages</option>
              <option value="Desserts">Desserts</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Food Image <span className="text-xs text-gray-400 font-normal">(Leave unchanged to keep current)</span>
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-indigo-500 group relative cursor-pointer">
            <input 
              type="file" id="image-upload" name="image" accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="space-y-1 text-center">
              {imagePreview ? (
                <div className="flex flex-col items-center">
                  <img src={imagePreview} alt="Preview" className="h-28 w-28 object-cover rounded-lg border mb-2" />
                  <p className="text-xs text-indigo-600 font-medium">Click or drag to replace image</p>
                </div>
              ) : (
                <>
                  <svg className="mx-auto h-12 w-12 text-gray-400 group-hover:text-indigo-500" stroke="currentColor" fill="none" viewBox="0 0 48 48"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <div className="flex text-sm text-gray-600 justify-center">
                    <span className="relative font-medium text-indigo-600">Upload a file</span>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
          <button 
            type="button" onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button 
            type="submit" disabled={editMutation.isPending}
            className={`px-5 py-2 text-white text-sm font-medium rounded-lg shadow-sm ${
              editMutation.isPending ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {editMutation.isPending ? 'Updating...' : 'Update Item'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditFood