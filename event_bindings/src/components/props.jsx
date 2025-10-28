import { Component } from "react";

export class Props extends  Component{

    render(){
        return <div style={{border:"1px solid red", width:"25rem"}}>
        
<p> student card </p>
<p>name:{this.props.name}</p>
<p>employee id:{this.props.employeeId}</p>
<p>designation:{this.props.designation}</p>


        </div>
    }
}