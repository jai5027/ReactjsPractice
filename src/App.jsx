 import Result from "./Components/Result"
 import { useState } from "react"
 import Q from "./Components/Q"
 import Time from "./Components/Time"

function App () {

  const [over, setOver] = useState(false)
 const [score, setScore] = useState(0)
 const [currenindex, setCurrentindex] = useState(0)
 const [time, setTime] = useState(50)
 const [worng, setWorng] = useState(0)
 
  return (<>
  
{over ? (<Result setOver={setOver} score={score} setScore={setScore} setTime={setTime} currenindex={currenindex} setCurrentindex={setCurrentindex}/>) : 

 (<>
 <Time setOver={setOver} time={time} setTime={setTime}/>
 <Q setOver={setOver} setScore={setScore} currenindex={currenindex} setCurrentindex={setCurrentindex} worng={worng} setWorng={setWorng}/>
 </>  
 )} 

</>
  )
}
export default App































 



 