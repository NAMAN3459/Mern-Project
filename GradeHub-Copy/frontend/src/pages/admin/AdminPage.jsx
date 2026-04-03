import DashboardLayout from "../../components/DashboardLayout";

function AdminDashboard() {
  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Total Teachers</h2>
          <p className="text-2xl font-bold">10</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Total Students</h2>
          <p className="text-2xl font-bold">50</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Total Classes</h2>
          <p className="text-2xl font-bold">5</p>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default AdminDashboard;