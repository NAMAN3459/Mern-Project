import { useState } from "react";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";


// function TeacherDashboard() {

//   const [className, setClassName] = useState("");
//   const [students, setStudents] = useState([]);
//   const [assignmentMarks, setAssignmentMarks] = useState("");
// const [labMarks, setLabMarks] = useState("");
// const [subject, setSubject] = useState("");

//   const fetchStudents = async () => {

//     try {

//       const token = localStorage.getItem("token");

//       const res = await axios.get(
//         `http://localhost:5000/api/teacher/students/${className}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       setStudents(res.data.students);

//     } catch (error) {

//       alert("Error fetching students");

//     }

//   };

//   const uploadMarks = async (studentId) => {

//   try {

//     const token = localStorage.getItem("token");

//     await axios.post(
//       "http://localhost:5000/api/teacher/upload-marks",
//       {
//         studentId,
//         subject,
//         assignmentMarks,
//         labMarks
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     alert("Marks uploaded successfully");

//   } catch (error) {

//     alert("Error uploading marks");

//   }

// };

//   return (
//     <div className="p-10">

//       <h1 className="text-3xl font-bold mb-6">
//         Teacher Dashboard
//       </h1>

//       <input
//   placeholder="Subject"
//   className="border p-2 mb-4"
//   value={subject}
//   onChange={(e) => setSubject(e.target.value)}
// />

//       <div className="flex gap-4 mb-6">

//         <input
//           placeholder="Enter Class Name"
//           className="border p-2"
//           value={className}
//           onChange={(e) => setClassName(e.target.value)}
//         />

//         <button
//           onClick={fetchStudents}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Fetch Students
//         </button>

//       </div>

//       <div>

// {students.map((student) => (
//   <div
//     key={student._id}
//     className="border p-4 mb-4 rounded"
//   >

//     <p><b>Name:</b> {student.name}</p>
//     <p><b>College ID:</b> {student.collegeId}</p>

//     <input
//       placeholder="Assignment Marks"
//       className="border p-2 mr-2"
//       onChange={(e) => setAssignmentMarks(e.target.value)}
//     />

//     <input
//       placeholder="Lab Marks"
//       className="border p-2 mr-2"
//       onChange={(e) => setLabMarks(e.target.value)}
//     />

//     <button
//       onClick={() => uploadMarks(student._id)}
//       className="bg-green-600 text-white px-4 py-2 rounded"
//     >
//       Upload Marks
//     </button>

//   </div>
// ))}

//       </div>

//     </div>
//   );
// }

function TeacherDashboard() {

  const [className, setClassName] = useState("");
  const [students, setStudents] = useState([]);
  const [assignmentMarks, setAssignmentMarks] = useState("");
  const [labMarks, setLabMarks] = useState("");
  const [subject, setSubject] = useState("");

  const fetchStudents = async () => {

 try {

  const token = localStorage.getItem("token");

  const res = await axios.get(
    `http://localhost:5000/api/teacher/students/${className}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  console.log("Response:", res.data);

  setStudents(res.data.students || []);

} catch (error) {

  console.error(error);
  alert("Error fetching students");

}

  };

  const uploadMarks = async (studentId) => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/teacher/upload-marks",
        {
          studentId,
          subject,
          assignmentMarks,
          labMarks
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Marks uploaded successfully");

    } catch (error) {

      alert("Error uploading marks");

    }

  };

  return (
    <DashboardLayout>

      {/* your existing code */}

      <div className="p-10">

        <h1 className="text-3xl font-bold mb-6">
          Teacher Dashboard
        </h1>

        <input
          placeholder="Subject"
          className="border p-2 mb-4"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <div className="flex gap-4 mb-6">

          <input
            placeholder="Enter Class Name"
            className="border p-2"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />

          <button
            onClick={fetchStudents}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Fetch Students
          </button>

        </div>

        <div>

          {students.map((student) => (
            <div
              key={student._id}
              className="border p-4 mb-4 rounded"
            >

              <p><b>Name:</b> {student.name}</p>
              <p><b>College ID:</b> {student.collegeId}</p>

              <input
                placeholder="Assignment Marks"
                className="border p-2 mr-2"
                onChange={(e) => setAssignmentMarks(e.target.value)}
              />

              <input
                placeholder="Lab Marks"
                className="border p-2 mr-2"
                onChange={(e) => setLabMarks(e.target.value)}
              />

              <button
                onClick={() => uploadMarks(student._id)}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Upload Marks
              </button>

            </div>
          ))}

        </div>

      </div>

    </DashboardLayout>
  );
}


export default TeacherDashboard;