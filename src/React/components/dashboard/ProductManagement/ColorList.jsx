import {useEffect} from "react";

export function ColorList(props){
  const {colors} = props;
    useEffect(()=>{
        console.log(colors)
    }, [])
  return (
    <td>
      <div className="flex justify-center">
        {
            colors &&
            colors.map((color, i)=>{
                return (
                    <Color key={"color-"+color+"-" + i} color={color}/>
                )
            })
        }
      </div>
    </td>
  )
}

export function Color(props){
    const {color} = props;
   return (
    <div className="overflow-hidden flex h-[20px] w-[40px] border shadow-sm rounded-lg" >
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