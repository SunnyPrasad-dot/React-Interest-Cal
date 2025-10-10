import { useState } from "react"

export function ControllForm(){

    let[credential,setcredential]=useState()

    function handlesubmit(e){
        e.preventDefault()
    }


    return(
        <>
        <h1>This  is control form </h1>
        <div className="formcontainer">
        

        <form onSubmit={handlesubmit}>
        <input type="text" id="text" placeholder="Enter YOur Name"/><br/>
        <input type="email" id="email" placeholder="enter Your Email"/><br/>   
        <input type="number" id="number" placeholder="enter your NUmber"/><br/>   
        <input type="submit" value="submit"  id="submit"/><br/>
        </form>

        </div>
        </>
    )


}