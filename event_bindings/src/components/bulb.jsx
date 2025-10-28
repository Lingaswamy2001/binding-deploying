import React, { Component } from "react";
import bulboffImg from "../assets/images/bulboffImg.jpg";
import bulbonImg from "../assets/images/bulbonImg.png";

export class Bulb extends Component {
  constructor() {
    super();
    this.state = { bulb: bulboffImg };
  }

  lightChange() {
    this.setState({ bulb: bulbonImg });
  }

  lightoff() {
    this.setState({ bulb: bulboffImg });
  }

  render() {
    return (
      <div>
        <p>bulb</p>
        <img src={this.state.bulb} alt="bulb" height="100px" />
        <button style={{ margin: "5px" }} onClick={() => this.lightChange()}> light on </button>
        <button onClick={() => this.lightoff()}>light off</button>
      </div>
    );
  }
}
