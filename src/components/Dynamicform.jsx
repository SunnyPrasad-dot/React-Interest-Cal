import { useState } from "react";

export function Dynamicform() {
  let [inputs, setinput] = useState([{ email: "" }]);
  let [errors, setErrors] = useState([]);

  function handlechange(i, e) {
    let newInputs = [...inputs];
    newInputs[i][e.target.name] = e.target.value;
    setinput(newInputs);

    // Validate email on change
    let newErrors = [...errors];
    if (!validateEmail(e.target.value)) {
      newErrors[i] = "Invalid email format";
    } else {
      newErrors[i] = "";
    }
    setErrors(newErrors);
  }

  function validateEmail(email) {
    // Simple regex for basic validation
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  function addfield() {
    setinput([...inputs, { email: "" }]);
    setErrors([...errors, ""]);
  }

  function handlesubmit(e) {
    e.preventDefault();

    // Check all emails before submit
    let invalidEmails = inputs.filter((v) => !validateEmail(v.email));
    if (invalidEmails.length > 0) {
      alert("Please enter valid emails before submitting.");
      return;
    }

    console.log(inputs);
    alert("All emails are valid!");
  }

  return (
    <>
      <h1>This is dynamic form</h1>
      <form onSubmit={handlesubmit}> 
    
    {inputs.map((v, i) => (
          <div key={i}>
            <input type="email" value={v.email} name="email" placeholder="Enter email" onChange={(e) => handlechange(i, e)}/>
            {errors[i] && <p style={{ color: "red" }}>{errors[i]}</p>}
          </div>
        ))}

        <button type="button" onClick={addfield}>
          Add Input
        </button>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
