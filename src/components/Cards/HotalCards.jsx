import { Component } from "react";
import { hotelCards } from "../../Data";
 class HotalCards extends Component{
    constructor(props){
        super(props);
    }
   render(){
    return<>
    <div id="hotal_card_parent">
        <img src={this.props.imgSrc} alt="" id="image"/>
         <div id="hotal_card_child">

            <h1 id="headiing">{this.props.title}</h1>

            <p>{this.props.description}</p>

            <span>📍{this.props.location}</span>

            <strong><span>pricePerNight ₹</span>{this.props.pricePerNight}</strong>

            <p>rating:-  <span> {this.props.rating}⭐</span></p>

            <p >amenities <ol id="amenities">{this.props.amenities.map(amenitie=>(
                <li>{amenitie}</li>
            ))}</ol></p>
         </div>
    </div>

    </>
   }

}
export default HotalCards;