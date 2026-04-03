import { useState } from "react";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";

// function AdminDashboard() {

//     const [showTeacherForm, setShowTeacherForm] = useState(false);
//     const [showStudentForm, setShowStudentForm] = useState(false);
//     const [teacherName, setTeacherName] = useState("");
//     const [teacherId, setTeacherId] = useState("");
//     const [teacherPassword, setTeacherPassword] = useState("");
//     const [studentName, setStudentName] = useState("");
//     const [studentId, setStudentId] = useState("");
//     const [studentPassword, setStudentPassword] = useState("");
//     const [className, setClassName] = useState("");
//     const [department, setDepartment] = useState("");
//     const [semester, setSemester] = useState("");

//     const createTeacher = async () => {
//         try {

//             const token = localStorage.getItem("token");

//             await axios.post("http://localhost:5000/api/admin/create-teacher", {
//                 name: teacherName,
//                 collegeId: teacherId,
//                 password: teacherPassword
//             }, {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             });

//             alert("Teacher created successfully");

//         } catch (error) {

//             alert(error.response?.data?.message || "Error creating teacher");

//         }
//     };

//     const addStudent = async () => {
//         try {

//             const token = localStorage.getItem("token");

//             await axios.post(
//                 "http://localhost:5000/api/admin/add-student",
//                 {
//                     name: studentName,
//                     collegeId: studentId,
//                     className,
//                     department,
//                     semester,
//                     password: studentPassword
//                 },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             );

//             alert("Student added successfully");

//         } catch (error) {

//             alert(error.response?.data?.message || "Error adding student");

//         }
//     };

//     return (
//         <div className="min-h-screen bg-gray-100 p-10">

//             <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//             <div className="flex gap-4 mb-10">

//                 <input
//                     placeholder="Name"
//                     className="border p-2 w-full mb-2"
//                     value={teacherName}
//                     onChange={(e) => setTeacherName(e.target.value)}
//                 />

//                 <input
//                     placeholder="College ID"
//                     className="border p-2 w-full mb-2"
//                     value={teacherId}
//                     onChange={(e) => setTeacherId(e.target.value)}
//                 />

//                 <input
//                     placeholder="Password"
//                     className="border p-2 w-full mb-2"
//                     value={teacherPassword}
//                     onChange={(e) => setTeacherPassword(e.target.value)}
//                 />

//                 <button
//                     onClick={createTeacher}
//                     className="bg-blue-600 text-white px-4 py-2 rounded"
//                 >
//                     Add Teacher
//                 </button>

//                 {/* <button
//                 {/* <button
//                     onClick={() => setShowTeacherForm(true)}
//                     className="bg-blue-600 text-white px-4 py-2 rounded"
//                 >
//                     Create Teacher
//                 </button> */}

//                 <input
//                     placeholder="Name"
//                     className="border p-2 w-full mb-2"
//                     value={studentName}
//                     onChange={(e) => setStudentName(e.target.value)}
//                 />

//                 <input
//                     placeholder="College ID"
//                     className="border p-2 w-full mb-2"
//                     value={studentId}
//                     onChange={(e) => setStudentId(e.target.value)}
//                 />

//                 <input
//                     placeholder="Password"
//                     className="border p-2 w-full mb-2"
//                     value={studentPassword}
//                     onChange={(e) => setStudentPassword(e.target.value)}
//                 />

//                 <input
//                     placeholder="Class"
//                     className="border p-2 w-full mb-2"
//                     value={className}
//                     onChange={(e) => setClassName(e.target.value)}
//                 />

//                 <input
//                     placeholder="Department"
//                     className="border p-2 w-full mb-2"
//                     value={department}
//                     onChange={(e) => setDepartment(e.target.value)}
//                 />

//                 <input
//                     placeholder="Semester"
//                     className="border p-2 w-full mb-2"
//                     value={semester}
//                     onChange={(e) => setSemester(e.target.value)}
//                 />

//                 <button
//                     onClick={addStudent}
//                     className="bg-green-600 text-white px-4 py-2 rounded"
//                 >
//                     Add Student
//                 </button>

//                 {/* <button
//                     onClick={() => setShowStudentForm(true)}
//                     className="bg-green-600 text-white px-4 py-2 rounded"
//                 >
//                     Add Student
//                 </button> */}

//             </div>

//             {showTeacherForm && (
//                 <div className="bg-white p-6 rounded shadow w-96 mb-6">
//                     <h2 className="text-xl font-semibold mb-4">Create Teacher</h2>

//                     <input
//                         placeholder="Name"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <input
//                         placeholder="College ID"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <input
//                         placeholder="Password"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <button className="bg-blue-600 text-white px-4 py-2 rounded">
//                         Create
//                     </button>
//                 </div>
//             )}

//             {showStudentForm && (
//                 <div className="bg-white p-6 rounded shadow w-96">
//                     <h2 className="text-xl font-semibold mb-4">Add Student</h2>

//                     <input
//                         placeholder="Name"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <input
//                         placeholder="College ID"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <input
//                         placeholder="Password"
//                         className="border p-2 w-full mb-2"
//                         value={studentPassword}
//                         onChange={(e) => setStudentPassword(e.target.value)}
//                     />

//                     <input
//                         placeholder="Class"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <input
//                         placeholder="Department"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <input
//                         placeholder="Semester"
//                         className="border p-2 w-full mb-2"
//                     />

//                     <button className="bg-green-600 text-white px-4 py-2 rounded">
//                         Add Student
//                     </button>
//                 </div>
//             )}

//         </div>
//     );
// }

function AdminDashboard() {

    const [showTeacherForm, setShowTeacherForm] = useState(false);
    const [showStudentForm, setShowStudentForm] = useState(false);
    const [teacherName, setTeacherName] = useState("");
    const [teacherId, setTeacherId] = useState("");
    const [teacherPassword, setTeacherPassword] = useState("");
    const [studentName, setStudentName] = useState("");
    const [studentId, setStudentId] = useState("");
    const [studentPassword, setStudentPassword] = useState("");
    const [className, setClassName] = useState("");
    const [department, setDepartment] = useState("");
    const [semester, setSemester] = useState("");

    const createTeacher = async () => {
        try {

            const token = localStorage.getItem("token");

            await axios.post("http://localhost:5000/api/admin/create-teacher", {
                name: teacherName,
                collegeId: teacherId,
                password: teacherPassword
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Teacher created successfully");

        } catch (error) {

            alert(error.response?.data?.message || "Error creating teacher");

        }
    };

    const addStudent = async () => {
        try {

            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5000/api/admin/add-student",
                {
                    name: studentName,
                    collegeId: studentId,
                    className,
                    department,
                    semester,
                    password: studentPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Student added successfully");

        } catch (error) {

            alert(error.response?.data?.message || "Error adding student");

        }
    };

    return (
        <DashboardLayout>

            {/* Your existing admin code here */}

            <div className="min-h-screen bg-gray-100 p-10">

                <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

                <div className="flex gap-4 mb-10">

                    <input
                        placeholder="Name"
                        className="border p-2 w-full mb-2"
                        value={teacherName}
                        onChange={(e) => setTeacherName(e.target.value)}
                    />

                    <input
                        placeholder="College ID"
                        className="border p-2 w-full mb-2"
                        value={teacherId}
                        onChange={(e) => setTeacherId(e.target.value)}
                    />

                    <input
                        placeholder="Password"
                        className="border p-2 w-full mb-2"
                        value={teacherPassword}
                        onChange={(e) => setTeacherPassword(e.target.value)}
                    />

                    <button
                        onClick={createTeacher}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Add Teacher
                    </button>

                    {/* <button
                {/* <button
                    onClick={() => setShowTeacherForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Create Teacher
                </button> */}

                    <input
                        placeholder="Name"
                        className="border p-2 w-full mb-2"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                    />

                    <input
                        placeholder="College ID"
                        className="border p-2 w-full mb-2"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                    />

                    <input
                        placeholder="Password"
                        className="border p-2 w-full mb-2"
                        value={studentPassword}
                        onChange={(e) => setStudentPassword(e.target.value)}
                    />

                    <input
                        placeholder="Class"
                        className="border p-2 w-full mb-2"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                    />

                    <input
                        placeholder="Department"
                        className="border p-2 w-full mb-2"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                    />

                    <input
                        placeholder="Semester"
                        className="border p-2 w-full mb-2"
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                    />

                    <button
                        onClick={addStudent}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Add Student
                    </button>

                    {/* <button
                    onClick={() => setShowStudentForm(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Add Student
                </button> */}

                </div>

                {showTeacherForm && (
                    <div className="bg-white p-6 rounded shadow w-96 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Create Teacher</h2>

                        <input
                            placeholder="Name"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            placeholder="College ID"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            placeholder="Password"
                            className="border p-2 w-full mb-2"
                        />

                        <button className="bg-blue-600 text-white px-4 py-2 rounded">
                            Create
                        </button>
                    </div>
                )}

                {showStudentForm && (
                    <div className="bg-white p-6 rounded shadow w-96">
                        <h2 className="text-xl font-semibold mb-4">Add Student</h2>

                        <input
                            placeholder="Name"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            placeholder="College ID"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            placeholder="Password"
                            className="border p-2 w-full mb-2"
                            value={studentPassword}
                            onChange={(e) => setStudentPassword(e.target.value)}
                        />

                        <input
                            placeholder="Class"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            placeholder="Department"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            placeholder="Semester"
                            className="border p-2 w-full mb-2"
                        />

                        <button className="bg-green-600 text-white px-4 py-2 rounded">
                            Add Student
                        </button>
                    </div>
                )}

            </div>
            );

        </DashboardLayout>
    );
}

export default AdminDashboard;