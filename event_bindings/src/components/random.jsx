import { Component } from "react";

export  class Random extends Component {
  constructor() {
    super();
    this.state = { randomnumber: "" };
    
    this.handlenumber = this.number.bind(this);
  }

  number() {
    this.setState({ randomnumber: "5" });
  }
  changenumber=()=> {
    this.setState({randomnumber: "8"})
  }

  render() {
    return (
      <div>
        <p>{this.state.randomnumber}</p>
        <button onClick={this.handlenumber}>Click</button>
        <button onClick={this.changenumber}> click 2</button>
      </div>
    );
  }
}
