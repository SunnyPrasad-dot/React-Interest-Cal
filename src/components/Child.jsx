import { useState } from "react"

export function Child(prop){
 let {data}=prop
 
    let [address,setaddress]=useState({})
 
 return(
    
    <div style={{textAlign:"center"}}>
        <h1>This is Form</h1>
        <form >

        <input type="text" name="name" id="name" onChange={(e)=>console.log(e.target.value)} placeholder="enter name"/>
        <br />
        <input type="text" name="email" id="email"/>
        <br />
        <input type="text" name="number" id="number"/>
        <br />
        <input type="text" name="passward" id="passward"/>

        </form>
    </div>

    )
}