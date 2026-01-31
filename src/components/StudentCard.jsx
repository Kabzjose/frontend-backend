
import { useState } from "react";



export default function StudentCard({ student, onEdit, onDelete }) {
    const handleSave = () => {
        onEdit(draft); // Call onEdit with the updated draft
        setEdit(false); // Close the edit mode
    }
    const [edit, setEdit] = useState(false)
    const [draft, setDraft] = useState(student)
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            {!edit ? (
                <div className="flex-justify-between">
                    <div >
                        <h3 className="-lg font-semibold">{student.name}</h3>
                        <p className="-slate-600 -sm">{student.email}</p>
                        <p className="-slate-600 -sm">Age:{student.age}</p>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => setEdit(true)} className="bg-yellow-600 border px-3 py-1 rounded-lg -sm">Edit</button>
                        <button onClick={() => onDelete(student._id)} className="bg-red-600 -white border px-3 py-1 rounded-lg -sm ">Del</button>
                    </div>
                </div>
            ) : (
                <form>
                    <input
                        className="border rounded-lg px-3 py-1 w-full"
                        value={draft.name}
                        onChange={e => setDraft({ ...draft, name: e.target.value })}
                    />

                    <input className="border rounded-lg px-3 py-1 w-full"
                        value={draft.email}
                        onChange={e => setDraft({ ...draft, email: e.target.value })} />

                    <input className="border rounded-lg px-3 py-1 w-full"
                        value={draft.age}
                        onChange={e => setDraft({ ...draft, age: Number(e.target.value) })} />

                    <div>
                        <button onClick={handleSave} className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm">save</button>
                        <button onClick={() => setEdit(false)} type="button" className="border px-3 py-1 rounded-lg text-sm">Cancel</button>
                    </div>

                </form>
            )}
        </div>
)


}
