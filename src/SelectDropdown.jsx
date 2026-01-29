import { useState } from "react"


function App () {

  const [selectCon, setSelectCon] = useState('')

  const [selectCity, setSelectCity] = useState('')

const data = {
            india: ["indore","noida","delhi","pune"],
            usa: ["new york", "losangelis", "america", "canada"],
            japan: ["tokyo", "hirosima", "nagasaki"]
}
console.log(selectCon);
console.log(selectCity);

  

  return (<>
  
  <select value={selectCon} 
    onChange={(e) => {setSelectCon(e.target.value) 
    setSelectCity('')
    }} >

    <option value=''>---SELECT---</option>

    {Object.keys(data).map(item => {
      return <option key={item} value={item}>{item}</option>
    })}

  </select>


  {selectCon && <select value={selectCity} onChange={(e) => setSelectCity(e.target.value)}>

    <option value=''>---SELECT---</option>

    {data[selectCon].map(item => {
      return <option key={item} value={item}>{item}</option>
    })}

  </select> }


<h1>Country : {selectCon}</h1>
<h1>City: {selectCity}</h1>
  </>

  )
}
export default App













