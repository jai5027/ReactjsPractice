// function Para({show, setShow, p}) {

//     return (
//         <>
//   {show && <div className="flex-col h-100 w-150 bg-gray-500 absolute top-25 left-100 flex justify-center items-center">
//   <h1 className="text-2xl mb-5 font-semibold">{p}</h1>
//   <div className="mt-2 flex gap-5">
//   <button className="bg-red-500 px-3 py-1 text-white font-semibold">YES</button>
//   <button className="bg-green-500 px-3 py-1 text-white font-semibold">NO</button>
//   <button onClick={() => setShow(!show)} className="absolute text-3xl top-2 right-4">X</button>
// </div>

// </div>}
//         </>
//     )
// }

// export default Para



// const [show, setShow] = useState(false)
// const [edit, setEdit] = useState(false)



// <button onClick={() => setShow(true)} className="bg-red-500 px-3 py-1 text-white font-semibold">DELETE</button>
// <Para show={show} setShow={setShow} p={"Can You Sure Delete ?"}/>

// <button onClick={() => setEdit(true)} className="bg-green-500 px-3 py-1 text-white font-semibold">EDIT</button>
// <Para show={edit} setShow={setEdit} p={"Can You Sure Edit ?"}/>



















// phone 






{/* <div className="w-full flex flex-col gap-5 p-6">

  {Data.map((item, i) => {
    return <div key={i} className="md:flex bg-gray-500 p-3 rounded-lg p-10">

        
           <div className="md:w-1/4 flex justify-center items-center mb-5">
            <img src={item.image} />
           </div>
          
          
          <div className="flex-1">
            <h1>{item.title}</h1>
            <p>{item.rating} | {item.reviews}</p>
            <ul className="list-disc mt-3 ml-5">
              {item.details.map((del,i) => {
                return <li key={i}>{del}</li>
              })}
            </ul>
           
          <p className="mt-3 text-green-500">{item.offers.exchangeOffer}</p>
          <p className="text-green-300 mt-1">{item.offers.bankOffer}</p>        
          </div>


          

          <div className="flex md:items-end justify-center flex-col items-center ">
            <h3 className="text-[20px] font-semibold">{item.price}</h3>
            <p className="line-through">{item.originalPrice}</p>
            <p className="text-[15px] text-green-500">{item.discount}</p>
          </div>
    </div>
  })}
  
  
  </div> */}