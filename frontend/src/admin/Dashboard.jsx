import { Link, Outlet } from 'react-router'

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 font-sans antialiased text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col px-4 py-6 shadow-xl">
        <div className="mb-8 px-2">
          <h1 className="text-xl font-bold tracking-wider text-white uppercase">
            Admin Panel
          </h1>
        </div>
        
        {/* Navigation Links */}
        <nav className="flex-1 space-y-2">
          <Link 
            to="/admin/user-management" 
            className="flex items-center px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium text-sm tracking-wide"
          >
            User Management
          </Link>
          <Link 
            to="/admin/food-management" 
            className="flex items-center px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium text-sm tracking-wide"
          >
            Foods Management
          </Link>
          <Link 
            to="/admin/order-management" 
            className="flex items-center px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium text-sm tracking-wide"
          >
            Order Management
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm p-6 min-h-[calc(100vh-4rem)]">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Dashboard