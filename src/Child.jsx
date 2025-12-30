import { Component } from "react";
export default class Child extends Component{
    constructor(props){
       super(props)
    }

    render(){

        return<>
             <p>my name {this.props.ename} age is {this.props.age} is present {this.props.present} otherdetails {this.props.otherDetails} skils are {this.props.skills[0]} street is {this.props.empaddress.area} {this.props.empdata()}</p>
        </>
    }
}