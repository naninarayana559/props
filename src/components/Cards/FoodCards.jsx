import { Component } from "react";
 export default class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(Object.keys(this.props));
        ['img', 'title', 'desc', 'category', 'price', 'rating', 'isveg']
        return<>
               <div id="food_card_parent">
                     <img src={this.props.img} alt={this.props.title} style={{width:"350px",height:"300px", borderRadius: "10px 10px 0px 0px"}}/>
                    <div id="food_card_child">
                        <h1>{this.props.title} </h1>
                        <p>{this.props.desc} </p>
                        <p> <b>category:</b> {this.props.category} </p>
                        <p> <b>price: </b>{this.props.price} </p>
                        <p><b>rating: </b>{this.props.rating} </p>
                        <p>isveg {this.props.isveg?"🟢":"🔴"} </p>
                    </div>
               </div>
        </>
    }
}