import { useState } from "react";

export function List_keys() {
  const [data, setdata] = useState([]);

  function makearr(v) {
    let arr = [];
    for (let i = 0; i < v; i++) {
      arr.push(i);
    }
    setdata([...data, ...arr]);
  }

  function Delete(index) {

    let newData = data.filter((v, i) => i !== index);
    // let newData = [...data]
    // newData.splice(IDBIndex,1)
    setdata(newData);
  }

  return (
    <>
      <h1 style={{ textAlign: "center" }}>This is key and List</h1>
      <input type="number" name="name" id="name" onChange={(e) => makearr(Number(e.target.value))}
      />

      <ul>
        {data.map((v, i) => (
          <li key={i}> {v} {" "} <button onClick={() => Delete(i)}>Delete</button></li>
        ))}
      </ul>
    </>
  );
}
