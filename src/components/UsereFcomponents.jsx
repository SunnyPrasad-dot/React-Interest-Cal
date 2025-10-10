// import { useEffect, useRef } from "react"


// export function Userfuse(){

//     let inputref = useRef()
//     console.log(inputref.current)

//     function check(){
//         console.log(inputref.current)
//     }

//     useEffect(()=>{
//     inputref.current.focus()
//     },[])
//     return(
//         <>
//         <h1 style={{textAlign: "center"}}>This useref hooks components </h1>
//         <input type="text" name="name" id="name" ref={inputref}/>
//         <button onCanPlay={()=>check()}>Change</button>

//         </>
//     )

// }

import { useState, useEffect } from "react";

export function Toy() {
  const [color, setColor] = useState("Red");

  console.log("Render: Toy is painted " + color);

  // This runs only the first time (Mount)
  useEffect(() => {
    console.log("Mount: Toy placed on table");
    return () => {
      console.log("Unmount: Toy removed from table");
    };
  }, []);

  return (
    <div>
      <p>The toy is {color}</p>
      <button onClick={() => setColor("Blue")}>Paint Blue</button>
      <button onClick={() => setColor("Green")}>Paint Green</button>
    </div>
  );
}

export default Toy;
