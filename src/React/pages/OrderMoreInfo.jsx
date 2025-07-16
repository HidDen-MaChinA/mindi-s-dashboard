import { useParams } from "react-router-dom";
import DashBoardLayout from "../components/dashboard/layout";
import { useEffect } from "react";

export default function OrderMoreInfo(){
    const params = useParams();
    useEffect(()=>{
        window.dashboard.findOrderById(params.id).then((res)=>{
            console.log(res)
        });
    }, [])
    return(
        <DashBoardLayout focused={"Orders"} location={["Update"]} >
            <div className="p-3">
                <OrderMoreInfoInput disabled label={"Name"} />
            </div>
        </DashBoardLayout>
    )
}


function OrderMoreInfoInput(props) {
  const { label } = props;
  return (
    <div className="">
      <div>{label}</div>
      <input className="px-3 py-1 shadow-sm rounded-xl border w-[200px]" type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}