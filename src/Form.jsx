import { useState } from "react"

function Form() {

const [show, setShow] = useState({name: '', email: '', phone: ''})


const ab = (e) => {
   const {name, value} = e.target
   setShow({...show, [name]: value})
}

const clear = () => {
  setShow({
    name: '',
    email:'',
    phone:''
  })
}

    return (<>

    <input
 name="name" 
 type="text"
 value={show.name}
 placeholder="Enter Name"
 onChange={ab}
/>

<input 
 name="email"
 type="text"
 value={show.email}
 placeholder="Enter Email"
 onChange={ab}
/>

<input 
 name="phone"
 type="text"
 value={show.phone}
 placeholder="Enter phone"
 onChange={ab}
/>

<h1>{show.name}</h1>
<h1>{show.email}</h1>
<h1>{show.phone}</h1>
<button onClick={clear}>Clear</button>

    
    
    </>)
}

export default Form