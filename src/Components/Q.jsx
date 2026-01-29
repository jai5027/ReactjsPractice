
import Questions from "./Questions.json"
function Q({setOver, setScore, setCurrentindex, currenindex, worng, setWorng}){
   
    const handle = (selecOption) => {
          if(selecOption === Questions[currenindex].Answer){
            setScore(prev => prev + 1)
          } else {
            setWorng(prev => prev + 1)
          }
         
          if(currenindex < Questions.length - 1){
          setCurrentindex(prev => prev + 1) 
          } else {
            setOver(true)
          }
    }

    return (
<>
<div className="flex justify-center items-center mt-5 text-2xl font-semibold">
     <h1>{Questions[currenindex].Question}</h1>
</div>



<h1>Woeng : {worng}</h1>
<div className="flex justify-center items-center flex-col mt-5 text-lg gap-5">
     {Questions[currenindex].options.map((item) => {
        return <button onClick={() => handle(item)} key={item} className="bg-black text-white px-3 py-1 rounded-lg">{item}</button>
     })}

</div>


</>
    )
}

export default Q


