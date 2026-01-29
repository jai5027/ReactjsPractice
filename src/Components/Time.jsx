
import { useEffect, useState } from "react"

function Time({setOver, time, setTime}) {

 const [format, setFormat] = useState('')
 

 useEffect(() => {
    const interId = setInterval(() => {
        setTime(prev => {
          if(prev <= 0){
            clearInterval(interId)
            return 0
          }
          return prev - 1
        })

     }, 1000)
 }, [])

 useEffect(() => {
  if(time === 0){
    setOver(true)
  }
    let formatedTime = (`${Math.floor(time/60).toString().padStart(2,0)}:${(time%60).toString().padStart(2,0)}`);
      setFormat(formatedTime)
 }, [time])

  return (
    <>
 <div className="flex justify-center items-center mt-10 font-semibold">
<h1 className="text-3xl">LEFT TIME: {format}</h1>
</div>
    </>
  )
}
export default Time
