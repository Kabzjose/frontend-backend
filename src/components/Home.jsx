import { useState, useEffect } from "react";
import StudentCard from "./StudentCard";
import StudentForm from "./StudentForm";

import { fetchStudents, createStudents, deleteStudents, updateStudent } from "../lib/api"


export default function Home() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        const data = await fetchStudents();
        setStudents(data)
      } catch (error) {
        setError(error.message);
      }
      finally { setLoading(false) }
    })();
  },
    [])

  async function handleAdd(student) {
    const created = await createStudents(student)
    setStudents(prev => [created, ...prev])
  }

  async function handleEdit(st) {
    const updated = await updateStudent(st._id, st)
    //for each student if the s._id matches st._id then  replace it with the updated student 

    setStudents(prev => prev.map(s => s._id === st._id ? updated : s))
  }

  async function handleDelete(student_id) {
    await deleteStudents(student_id)
    setStudents(prev => prev.filter(s => s._id !== student_id))
  }
  return (
    <main>
      <StudentForm onsubmit={handleAdd}></StudentForm>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {students.map(s => (
        <StudentCard
          key={s._id}
          student={s}
          onEdit={handleEdit}
          onDelete={handleDelete} />
      ))}

    </main>
  )
}
