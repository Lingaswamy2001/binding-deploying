import {Component} from "react"

export class Userdata extends Component{

constructor (){
super();
this.state={input:"",data:"", name:""}
}

inputchange(event){
console.log("changed");
this.setState({input:event.target.value})

}
submit=()=>{
    const n=prompt("enter our name")
    this.setState({data:this.state.input,input:"",name:n})
}



    render(){
        return <>
        <p>{this.state.input}</p>
        <p>{this.state.name}</p>
        <input type="text" onChange={(event)=>this.inputchange(event)} />
        <button onClick={this.submit}>submit</button>
        </>
    }
}