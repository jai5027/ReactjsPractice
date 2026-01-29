import { useState } from "react";

function GroupCheckbox() {
    
    const [languages, setLanguages] = useState({html: false, css: false, js: false})
    
    console.log(languages);
    
    function ab(e){
        const {name, checked} = e.target;
        setLanguages({...languages, [name]: checked})
    }

   const isAll = Object.values(languages).every(item => item === true)
console.log(isAll)

  return (<>

  <label htmlFor="sa" className="m-20 text-3xl"> 
   <input id="sa" 
   type="checkbox"
   checked={isAll}
   onChange={(e) => setLanguages({html: e.target.checked, css: e.target.checked, js: e.target.checked})} 
   /> Select All
</label>

    <label htmlFor="html" className="m-50 text-2xl">
<input id="html" type="checkbox" 
checked={languages.html}
name="html" 
onChange={ab}/>
HTML
 </label>

 <br/>


 <label htmlFor="css" className="m-50 text-2xl">
<input id="css" 
type="checkbox"
name="css" 
checked={languages.css} onChange={ab}/>
CSS
 </label>

<br/>

<label htmlFor="js" className="m-50 text-2xl">
<input id="js" 
type="checkbox"
name="js" 
checked={languages.js} onChange={ab}/>
JS
 </label>
    
    </>)
}


export default GroupCheckbox