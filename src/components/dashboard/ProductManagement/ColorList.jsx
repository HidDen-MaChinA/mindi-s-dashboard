import "./ColorList.css";
import {useEffect} from "react";

export function ColorList(props){
  const {colors} = props;
  return (
    <div className="color-list-wrapper">
        {
            colors &&
            colors.map((color)=>{
                return (
                    <Color color={color}/>
                )
            })
        }
    </div>
  )
}

function Color(props){
    const {color} = props;
   return (
    <div className="color" >
        {
            color.colorFragments.map((colorFragment)=>{
                return <ColorFragment colorFragment={colorFragment}/>
            })
        }
    </div>
   ) 
}

function ColorFragment(props){
    const {colorFragment} = props;
    return (
        <div style={{
            backgroundColor:colorFragment.color
        }} className="color-fragment"></div>
    )
}