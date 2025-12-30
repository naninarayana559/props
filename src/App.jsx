import { Component } from "react";
import Child from "./Child";
import Cards from "./Cards";
import DefaultProps from "./components/DefaultProps";
// import carDetails from "./Data";
export default class App extends Component{
  render(){
    return <>
    {/* <Child  ename="nani" age={21}/> 
    <Child  ename="sai" age={26} present={true} otherDetails={null} skills={["java","python"]} empaddress={{area:"kbhp",dist:"hyb"}} empdata={function () {console.log();}} /> */}

    {/* <Cards imgsrc="https://images.ctfassets.net/wtodlh47qxpt/2zDCHJjRjp1CNsrytoNRJk/fa202b221bf6d3d893eabc9528171046/BUCKETS_Ultimate-Savings-Chicken-Bucket_Delivery.jpg?h=600&w=800&fm=webp&fit=fill"  heading="Ultimate Savings Bucket" paragraph="Save 31% on 4pc Hot & Crispy, 6 Wings, 4 Strips, 2 Dips  & Pepsi PET [serves 2-3 ]"/>
    <Cards imgsrc="https://images.ctfassets.net/wtodlh47qxpt/2zDCHJjRjp1CNsrytoNRJk/fa202b221bf6d3d893eabc9528171046/BUCKETS_Ultimate-Savings-Chicken-Bucket_Delivery.jpg?h=600&w=800&fm=webp&fit=fill"  heading="Ultimate Savings Bucket" paragraph="Save 31% on 4pc Hot & Crispy, 6 Wings, 4 Strips, 2  Dips  & Pepsi PET [serves 2-3 ]"/> */}
     
    
   {/* <Cards imgsrc={carDetails[0].imgsrc}  heading={carDetails[0].heading} paragraph={carDetails[0].paragraph}/>
   <Cards imgsrc={carDetails[1].imgsrc}  heading={carDetails[1].heading} paragraph={carDetails[1].paragraph}/> */}

    {/* {carDetails.map(rev=> (<Cards imgsrc={rev.imgsrc}  heading={rev.heading} paragraph={rev.paragraph}/>))} */}
    {/* <Cards/> */}
    <DefaultProps mobileno={2345678} username="nani"/>
     
    </>
    
  }
}