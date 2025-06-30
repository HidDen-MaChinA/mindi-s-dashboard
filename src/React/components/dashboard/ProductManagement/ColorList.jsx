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

export function Color(props){
    const {color} = props;
   return (
    <div className="overflow-hidden flex h-[30px] w-[70px] border shadow-sm rounded-lg" >
        {
            color.colorFragments.map((colorFragment, i)=>{
                return <ColorFragment key={"color-fragment-"+colorFragment+"-"+i} colorFragment={colorFragment}/>
            })
        }
    </div>
   ) 
}

function ColorFragment(props){
    const {colorFragment} = props;
    return (
        <span style={{
            backgroundColor:colorFragment.color
        }} className="flex-1"></span>
    )
}