import { useState } from "react"


function App () {

const [languages, setLanguages] = useState({html: false, css: false, js: false})

function ab(e) {
  const key = e.target.name;
  setLanguages({...languages, [key] : e.target.checked})
}

  const isAll = Object.values(languages).every(item => item === true)

  return (<>

  <label htmlFor="all">
   <input 
    id="all"
    type="checkbox"
    checked={isAll}
    onChange={(e) => setLanguages({html: e.target.checked, css: e.target.checked, js: e.target.checked})}
   />
ALL SELECT
  </label>

<br />
<br />

{Object.keys(languages).map(item => {
  return (<label htmlFor={item} key={item}>
<input 
 checked={languages[item]}
 type="checkbox"
 id={item}
 name={item}
 onChange={ab}
/> HTML
</label>
  )
})}


<br />

{languages.html && 'HTML SELECTED'}
{languages.css && 'CSS SELECTED'}
{languages.js && 'JS SELECTED'}


  </>

  )
}
export default App













// import Result from "./Components/Result"
// import { useState } from "react"
// import Q from "./Components/Q"
// import Time from "./Components/Time"






// const [over, setOver] = useState(false)
// const [score, setScore] = useState(0)
// const [currenindex, setCurrentindex] = useState(0)
// const [time, setTime] = useState(5)



  {/* {over ? (<Result setOver={setOver} score={score} setScore={setScore} setTime={setTime} currenindex={currenindex} setCurrentindex={setCurrentindex}/>) : 

 (<>
 <Time setOver={setOver} time={time} setTime={setTime}/>
 <Q setOver={setOver} setScore={setScore} currenindex={currenindex} setCurrentindex={setCurrentindex}/>
 </>  
 )} */}
