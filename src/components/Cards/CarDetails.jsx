import { Component } from "react";
export default class CarDetails extends Component{
    constructor(porps){
        super(porps)
    }
    render(){
        return<>
            <div style={{width:"300px" ,backgroundColor:"lightgray", display:"flex",flexDirection:"row",justifyContent:"center", alignItems:"center"}}>
            <img src={this.props.imgsrc} alt="" style={{width:"300px", }} id="img"/>
            <h1>{this.props.heading}</h1>
            <p>{this.props.paragraph}</p>
        </div>

        </>
    }
}