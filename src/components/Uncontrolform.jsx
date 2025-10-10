
export function Uncontrolform(){
 return(
    <>
    import { useRef } from "react"
import "../App.css"
export function  Uncontroll(){
let nameref=useRef()
let emailref=useRef()
let passwordref=useRef()


console.log("component rerender")

function handlesubmit(e){
e.preventDefault();
let obj={
    name:nameref.current.value,
    email:emailref.current.value,
    password:passwordref.current.value,
}
console.log(obj)
}

return (
<>
<h1 style={{ textAlign: "center" }}>This is uncontroll form</h1>

<div className="form-container">
  <form className="uncontrolled-form" onSubmit={handlesubmit}>
    <input type="text" name="name" id="name" ref={nameref} placeholder="Name" />
    <input type="email" name="email" id="email" ref={emailref} placeholder="Email" />
    <input type="password" name="password" id="password" ref={passwordref} placeholder="Password" />
    <input type="submit" value="Submit" />
  </form>
</div>


</>

)

}
    </>
 )
}