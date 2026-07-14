import { useQuery } from '@tanstack/react-query'
import { getOrders } from '../services/order.services' // Assuming this is your service path

const OrderManagement = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  })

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
        <p className="text-sm mt-1">Failed to load orders. Please try again later.</p>
      </div>
    )
  }

  // Helper function to dynamically style status badges
  const getStatusBadge = (status) => {
    const base = "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border"
    switch (status?.toLowerCase()) {
      case 'pending':
        return `${base} bg-amber-50 text-amber-700 border-amber-100`
      case 'preparing':
        return `${base} bg-blue-50 text-blue-700 border-blue-100`
      case 'completed':
        return `${base} bg-emerald-50 text-emerald-700 border-emerald-100`
      case 'cancelled':
        return `${base} bg-rose-50 text-rose-700 border-rose-100`
      default:
        return `${base} bg-gray-50 text-gray-700 border-gray-100`
    }
  }

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Order Management</h2>
          <p className="text-sm text-gray-500 mt-1">Track incoming client orders, update fullfillment progress, and inspect payments.</p>
        </div>
      </div>

      {/* Content Conditionals */}
      {data?.orders?.length > 0 ? (
        <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm bg-white">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-600">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items Ordered</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
              {data.orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                  {/* Order ID */}
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-gray-400 whitespace-nowrap">
                    #{order._id.slice(-6).toUpperCase()}
                  </td>
                  {/* Customer Info */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{order.user?.name || "Guest Customer"}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{order.user?.email || ""}</div>
                  </td>
                  {/* Items Summary list */}
                  <td className="px-6 py-4 max-w-xs">
                    <div className="text-gray-600 truncate">
                      {order.items?.map(item => `${item.food?.name || 'Item'} (x${item.quantity || 1})`).join(', ')}
                    </div>
                  </td>
                  {/* Price */}
                  <td className="px-6 py-4 font-mono font-medium text-gray-900 whitespace-nowrap">
                    ${order.totalAmount?.toFixed(2)}
                  </td>
                  {/* Dynamic Status Badge */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getStatusBadge(order.status)}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                  {/* Action Row Controls */}
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex space-x-3">
                      <button className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors">
                        View Details
                      </button>
                      <button className="text-gray-400 hover:text-gray-600 transition-colors">
                        Update Status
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
          <p className="text-gray-500 text-base">No orders available right now.</p>
        </div>
      )}
    </div>
  )
}

export default OrderManagement