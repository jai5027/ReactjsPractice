import { useEffect, useRef, useState } from "react"


function App () {

  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [includeCharacters, setIncludeCharacters] = useState(false)

  const [save, setSave] = useState([])
  const Refrence = useRef()
 
  const Generater = () => {
    let pass = "";
    let str = "QWERTYUIOPLKJHGFDSAZXCVBNMpoiuytrewqasdfghjklmnbvcxz"
    
    if(includeNumbers) str += "0123456789"
    if(includeCharacters) str += "~`!@#$%^&*?/><,.'|+-"

    for(let i=1; i<=length; i++){
    let passlength = Math.floor(Math.random()*str.length)
    let randomInx = str.charAt(passlength)
    pass += randomInx
    }
    setPassword(pass)
  }

  const CopyPass = () => {
    navigator.clipboard.writeText(password)
    Refrence.current.select()
    Refrence.current.setSelectionRange(0,9)
  }

  useEffect(() => {
   Generater()
  }, [length, includeNumbers, includeCharacters])

  return (<>

<div className="select-none flex flex-col gap-5 max-w-150 m-auto p-5">

    <h1 className="text-center mt-5 font-semibold text-xl">Password Generater</h1>

    <input className="outline-none border-none bg-gray-300 rounded-lg py-2 px-2"
     type="text"
     readOnly={true}
     placeholder="Password"
     value={password}
     ref={Refrence}
    />

     <input 
     type="range" 
     className="accent-blue-500"
     value={length}
     min={0}
     max={100}
     onChange={(e) => setLength(e.target.value)}  
    /> 

  <label htmlFor="num" className="text-lg font-semibold mt-1">
    <input 
     id="num"
     type="checkbox"
     checked={includeNumbers}
     onChange={(e) => setIncludeNumbers(e.target.checked)}
    />Include Numbers
  </label>  

   <label htmlFor="char" className="text-lg font-semibold mt-1">
    <input 
     id="char"
     type="checkbox"
     checked={includeCharacters}
     onChange={(e) => setIncludeCharacters(e.target.checked)}
    />Include Characters
  </label>  

<button className="bg-blue-500 py-2 rounded-xl text-white" onClick={CopyPass}>Copy Password</button>

<button className="bg-blue-500 py-2 rounded-xl text-white" onClick={() => {setLength(8); setIncludeCharacters(false); setIncludeNumbers(false); setSave([])}}>Reset Password</button>

<button className="bg-blue-500 py-2 rounded-xl text-white" onClick={() => setSave([...save, password])}>Save Password</button>

{save.map((item) => {
  return <p key={item}>{item}</p>
})}
</div>

  </>

  )
}
export default App













