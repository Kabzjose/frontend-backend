const API = import.meta.env.VITE_API_URL;

export async function fetchStudents() {
    const res= await fetch(`${API}/students`) 
    if(!res.ok) throw new Error("failed to fetch")
        return res.json()
}

export async function createStudents(data) {
    const res =await fetch(`${API}/students`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(data)});
        return res.json()
}
export async function updateStudent(id,data) {
    const res =await fetch(`${API}/students/${id}`,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(data)});
        return res.json()
    
}

export async function deleteStudents(id){
    await fetch(`${API}/students/${id}`,{
        method:"DELETE",
 } )
}