import { useState } from "react"



export default function StudentForm({ onsubmit }) {
  const [form, setForm] = useState({ name: "", email: "", age: "" })
  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))//copies and paste the previous form and update it with the new inputs
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.age) return;

    onsubmit({ ...form, age: Number(form.age) })//converts age to a number
    setForm({ name: "", email: "", age: "" })//after submission set everything to default
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-4 flex flex-wrap gap-2">
      <input type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="name"
        className="border-rounded-lg px-3 py-2 flex-1"
      />
      <input type="text"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="email"
        className="border-rounded-lg px-3 py-2 flex-1" />
      <input name="age"
        value={form.age}
        onChange={handleChange}
        placeholder="age"
        className="border-rounded-lg px-3 py-2 w-24" />

      <button type="submit" className="bg-blue-600 text-white rounded-lg px-4 py-2 hover-blue-700">Add</button>
    </form>
  )
}
