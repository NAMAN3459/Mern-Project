import DashboardLayout from "../../components/DashboardLayout";

function TeachersPage() {
  return (
    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-4">Manage Teachers</h1>

      {/* Add Teacher Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <input placeholder="Name" className="border p-2 mr-2" />
        <input placeholder="College ID" className="border p-2 mr-2" />
        <input placeholder="Password" className="border p-2 mr-2" />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Teacher
        </button>
      </div>

      {/* Teachers List */}
      <div className="bg-white p-4 rounded shadow">
        <table className="w-full">

          <thead>
            <tr>
              <th>Name</th>
              <th>College ID</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Rahul</td>
              <td>T101</td>
              <td>
                <button className="text-blue-500 mr-2">Edit</button>
                <button className="text-red-500">Delete</button>
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </DashboardLayout>
  );
}

export default TeachersPage;