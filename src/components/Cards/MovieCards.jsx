import { Component } from "react";
 export default class MovieCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(Object.keys(this.props));
        // ['img', 'titile', 'desc', 'year', 'rating', 'duration']
        return<>
               <div id="movie_card_parent">
                     <img src={this.props.img} alt={this.props.title} style={{width:"350px",height:"300px", borderRadius: "10px 10px 0px 0px"}}/>
                    <div id="movie_card_child">
                        <h1>{this.props.title}</h1>
                        <p>{this.props.desc} </p>
                        <p><b>genre: </b>{this.props.genre.join(" , ")}</p>
                        <p><strong>releaseYear: </strong> {this.props.year} </p>
                        <h2>{this.props.price} </h2>
                        <p> <b>rating: </b> {this.props.rating} </p>
                        <p> <b>duration: </b>{this.props.duration} </p>
                    </div>
               </div>
        </>
    }
}