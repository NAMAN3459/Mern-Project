import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../components/DashboardLayout";


// function StudentDashboard() {

//   const [marks, setMarks] = useState([]);

//   useEffect(() => {

//     const fetchMarks = async () => {

//       try {

//         const token = localStorage.getItem("token");

//         const res = await axios.get(
//           "http://localhost:5000/api/student/my-marks",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`
//             }
//           }
//         );

//         setMarks(res.data.marks);

//       } catch (error) {

//         alert("Error fetching marks");

//       }

//     };

//     fetchMarks();

//   }, []);

//   return (
//     <div className="p-10">

//       <h1 className="text-3xl font-bold mb-6">
//         Student Dashboard
//       </h1>

//       <table className="w-full border">

//         <thead className="bg-gray-200">
//           <tr>
//             <th className="border p-2">Subject</th>
//             <th className="border p-2">Assignment Marks</th>
//             <th className="border p-2">Lab Marks</th>
//           </tr>
//         </thead>

//         <tbody>

//           {marks.map((mark) => (
//             <tr key={mark._id}>

//               <td className="border p-2">{mark.subject}</td>
//               <td className="border p-2">{mark.assignmentMarks}</td>
//               <td className="border p-2">{mark.labMarks}</td>

//             </tr>
//           ))}

//         </tbody>

//       </table>

//     </div>
//   );
// }

function StudentDashboard() {

  const [marks, setMarks] = useState([]);

  useEffect(() => {

    const fetchMarks = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/student/my-marks",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setMarks(res.data.marks);

      } catch (error) {

        alert("Error fetching marks");

      }

    };

    fetchMarks();

  }, []);

  return (
    <DashboardLayout>

      {/* your existing code */}
      <div className="p-10">

        <h1 className="text-3xl font-bold mb-6">
          Student Dashboard
        </h1>

        <table className="w-full border">

          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Subject</th>
              <th className="border p-2">Assignment Marks</th>
              <th className="border p-2">Lab Marks</th>
            </tr>
          </thead>

          <tbody>

            {marks.map((mark) => (
              <tr key={mark._id}>

                <td className="border p-2">{mark.subject}</td>
                <td className="border p-2">{mark.assignmentMarks}</td>
                <td className="border p-2">{mark.labMarks}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
      );


    </DashboardLayout>
  );
}


export default StudentDashboard;