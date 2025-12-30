import { Component } from "react";
import HotalCards from "./components/Cards/HotalCards";
import { hotelCards,foodCards,movieCards} from "./Data";
import FoodCards from "./components/Cards/FoodCards";
import MovieCards from "./components/Cards/MovieCards";
export default class Cards extends Component{
     
    render(){
        return<>
       <div class="hotel_cards">
              {hotelCards.map(hotal=>{
            return <HotalCards title={hotal.title} imgSrc={hotal.imgSrc} description={hotal.description} pricePerNight={hotal.pricePerNight}
            location={hotal.location} rating={hotal.rating} amenities={hotal.amenities}  />
        })}
       </div>

       <div id="food_Cards" class="hotel_cards">
        {foodCards.map(food=>{
            return <FoodCards img={food.imgSrc} title={food.title} desc={food.description} category={food.category} price={food.price} rating={food.rating} isveg={food.isVeg}/>
        })}
       </div>
          
          <div class="hotel_cards">
            {movieCards.map(movie=>{
                return <MovieCards img={movie.imgSrc} title={movie.title} genre={movie.genre} desc={movie.description} year={movie.releaseYear} rating={movie.rating} duration={movie.duration} />
            })}
          </div>
          
        </>
    }
}