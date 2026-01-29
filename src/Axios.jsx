import axios from "axios";
import { useEffect, useState } from "react";

function Axios() {
    
     const [users, setUsers] = useState([])
  const [del, setDel] = useState({name:'', age:''})

  axios.interceptors.request.use((config) => {
    config.headers.Authorization = "me hacker hu"
   
    return config
  })

  axios.interceptors.response.use((response) => {
    
    
    return response
  })

  const postDel = (e) => {
    const {name, value} = e.target;
    setDel(prev => {return {...prev, [name]: value}})
  }

const fetchData = async () => {
  let respones = await axios.get(`https://696bdd84624d7ddccaa23a7d.mockapi.io/users`)
  setUsers(respones.data);
}

const PostData = async () => {
    if(del.name === "" || del.age === ""){
      alert("Enter Details")
      return 
    }
  //   await axios({url:`https://696bdd84624d7ddccaa23a7d.mockapi.io/users`,
  //   method:'post',
  //   data: del
  //  })
     
    await axios.post(`https://696bdd84624d7ddccaa23a7d.mockapi.io/users`, del,{
      onUploadProgress: (process) => {
        const pro = (process.loaded / process.total)*100
        console.log(pro)
      }
    })

   fetchData()
   setDel({name:'', age:''})
  }          

const EditData = async () => {
  await axios({url:`https://696bdd84624d7ddccaa23a7d.mockapi.io/users/${del.id}`,
    method:'put',
    data: del
   })
   fetchData()
   setDel({name:'', age:''})
}  

const postDelete = async (id) => {
  await axios.delete(`https://696bdd84624d7ddccaa23a7d.mockapi.io/users/${id}`)
   fetchData()
}


 useEffect(() => {
     fetchData()
 },[])

    return (<>

<div className="flex items-center flex-col gap-3 mb-5 mt-5">
   <input className="ouline-none bg-gray-300 text-black p-3 rounded-lg"
     type="text"
     placeholder="Enter Name"
     name="name"
     value={del.name}
     onChange={postDel}
    />

    <input className="ouline-none bg-gray-300 text-black p-3 rounded-lg"
     type="number"
     placeholder="Enter Age"
     name="age"
     value={del.age}
     onChange={postDel}
    />
{del.EditMode ? 
(<button className="bg-amber-300 px-3 py-1 rounded-lg" onClick={EditData}>SAVE POST</button>  
) : 
(<button className="bg-amber-300 px-3 py-1 rounded-lg" onClick={PostData}>POST</button>  
)}

</div>
   {users.map((item, i) => {
    return <div key={i} className="flex">
    <div className="bg-gray-500 p-6 max-w-200 m-auto text-white rounded-2xl mb-5 flex justify-center flex-col">
      <h1>ID: {item.id}</h1> 
      <h1>Name: {item.name}</h1>
      <h1>Age: {item.age}</h1>
      <button onClick={()=> setDel({...item, EditMode:true})} className="bg-lime-400 text-black font-semibold py-1 mt-2">EDIT</button>
      <button onClick={() => postDelete(item.id)} className="bg-red-400 text-black font-semibold py-1 mt-2">DELETE</button>
    </div>
    </div>
   })}
   
    </>)
}

export default Axios