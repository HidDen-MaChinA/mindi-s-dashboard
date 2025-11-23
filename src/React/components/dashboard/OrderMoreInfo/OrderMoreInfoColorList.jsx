import {useEffect} from "react";

export function OrderMoreInfoColorList(props){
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

function Color(props){
    const {color} = props;
   return (
    <div className="overflow-hidden relative flex justify-center items-center h-[30px] w-[50px] border shadow-sm rounded-lg" >
        <span className="text-white rounded-lg bg-[#00000050] px-1 absolute" >
            {color.productNumber}
        </span>
       <div className="flex w-full h-full">
        {
            color.color.colorFragments.map((colorFragment, i)=>{
                return <ColorFragment key={"color-fragment-"+colorFragment+"-"+i} colorFragment={colorFragment}/>
            })
        }
       </div>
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