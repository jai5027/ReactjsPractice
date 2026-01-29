function Result({score, setTime, setScore, setCurrentindex, setOver}) {
    
function reset() {
    setTime(5)
    setCurrentindex(0)
    setScore(0)
    setOver(false)
}

    return (<>
    
    <h1>RESULT</h1>
   <h1>YOUR SCORE IS {score}</h1>    
   <button onClick={reset}>RESET</button>
    </>)
}

export default Result