import { Link } from "react-router-dom";

function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">

        <h2 className="text-2xl font-bold mb-6">GradeHub</h2>

<ul className="space-y-4">

  <li><Link to="/admin/dashboard">Dashboard</Link></li>
  <li><Link to="/admin/teachers">Teachers</Link></li>
  <li><Link to="/admin/students">Students</Link></li>

</ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">

        {/* Top Navbar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">Dashboard</h1>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        {children}

      </div>

    </div>
  );
}

export default DashboardLayout;