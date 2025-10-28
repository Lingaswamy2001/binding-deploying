import React, { Component } from "react";
import {Bulb} from "./components/bulb";
import {Random} from "./components/random"
import {Userdata} from "./components/userdata"
import {Props} from "./components/props"
export class App extends Component {
  render() {
    return (
      <>
        <p>App</p>
        <Bulb />
        <Random />
        <Userdata />
        <Props name="lingaswamy" designation="SDE 1" employeeId={123456} skills={["java", "spring boot"]}/>
        <Props name="chinna" designation="SDE 2" employeeId={654321}/>

<p>hello world</p>

      </>
    );
  }
}

export default App; 
