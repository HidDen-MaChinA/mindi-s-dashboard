export function OrderRow(props){
  const {order} = props;
  const statues = [
    {
      label: "Prod",
      value: 0,
    },
    {
      label: "To Deliver",
      value: 1,
    },
    {
      label: "Delivered",
      value: 2,
    },
    {
      label: "Canceled",
      value: 3,
    },
  ];
  
  return (
    <tr className="border-b">
      <td>
        <div className="flex flex-col">
          <span className="text-lg">{order.name}</span>
          <span className="text-md text-gray-500">Sabotsy Namehana</span>
        </div>
      </td>
      <td className="text-center">
          20000 Ar
      </td>
      <td className="text-center">
        23
      </td>
      <td>
        <OrderStatus status={
          statues.find((status)=>{
            return status.value === order.status
          })
        }/>
      </td>
    </tr>
  );
}

function OrderStatus(props){
  const {status} = props
  switch(status.value){
    case(0):
      return <div className="bg-yellow-300 p-1 text-center rounded-lg">{status.label}</div>;    
    case(1):
      return <div className="bg-orange-300 p-1 text-center rounded-lg">{status.label}</div>;    
    case(2):
      return <div className="bg-yellow-300 p-1 text-center rounded-lg">{status.label}</div>;    
  }
  return <div className="bg-gray-300 p-1 text-center rounded-lg">Unknown</div>;
}