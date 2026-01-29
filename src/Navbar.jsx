function Navbar({open, setOpen}) {

    return (
    <>
    <div className="md:px-30 px-15 h-15 w-full bg-blue-400 flex justify-between items-center">
    
      <h1 className="md:text-xl text-[20px] font-semibold">JAI</h1>
      
        <div className="hidden md:block md:flex md:gap-15 md:mr-60 md:item-center">
      <a href="/">Home</a>
      <a href="/">Services</a>
      <a href="/">About</a>
      <a href="/">Contact</a>
      <a href="/">Shop</a>
    </div>

    <h1 onClick={() => setOpen(!open)} className="md:hidden text-[20px] font-semibold">MENU</h1>
    </div>
    
    <div className={`md:hidden absolute top-0 bg-blue-400 w-50 h-60 ${open ? 'translate-x-0' : '-translate-x-[100%]'} transition-all duration-300`}>
    <div className="flex flex-col gap-5 ml-10 mt-5">
      <button onClick={() => setOpen(false)} className="text-2xl absolute top-1 right-3">X</button>
      <a href="/">Home</a>
      <a href="/">Services</a>
      <a href="/">About</a>
      <a href="/">Contact</a>
      <a href="/">Shop</a>
      </div>
    </div> 
    </>
    )
}

export default Navbar