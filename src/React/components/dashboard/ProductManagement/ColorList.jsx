import "./ColorList.css";
import {useEffect} from "react";

export function ColorList(props){
  const {colors} = props;
  return (
    <td className="color-list-wrapper">
        {
            colors &&
            colors.map((color, i)=>{
                return (
                    <Color key={"color-"+color+"-" + i} color={color}/>
                )
            })
        }
    </td>
  )
}

function Color(props){
    const {color} = props;
   return (
    <span className="color" >
        {
            color.colorFragments.map((colorFragment, i)=>{
                return <ColorFragment key={"color-fragment-"+colorFragment+"-"+i} colorFragment={colorFragment}/>
            })
        }
    </span>
   ) 
}

function ColorFragment(props){
    const {colorFragment} = props;
    return (
        <span style={{
            backgroundColor:colorFragment.color
        }} className="color-fragment"></span>
    )
}