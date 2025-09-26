import "../App.css";
import { useState } from "react";
export function Demo(){

  let [time,settime]=useState(0)

  return (

    <>
    <h1>Time</h1>

<button type="button" class="button">
  <div class="button-top">Start</div>
  <div class="button-bottom"></div>
  <div class="button-base"></div>
</button>

<button type="button" class="button">
  <div class="button-top">Stop</div>
  <div class="button-bottom"></div>
  <div class="button-base"></div>
</button>

    </>
)
}