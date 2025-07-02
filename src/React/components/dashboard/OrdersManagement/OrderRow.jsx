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
  console.log(order)
  return (
    <tr className="border-b">
      <td>
        <div className="flex flex-col">
          <span className="text-lg">{order.name}</span>
          <span className="text-md text-gray-500">{order.location.length === 0 ? "Not Specified" : order.location}</span>
        </div>
      </td>
      <td className="text-center">
         {computeOrderTotal(order.products)} 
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

function computeOrderTotal(products){
  const productsTotalPrices = products.map((product)=>{
      const price = product.price;
      const totalProductNumber = product.priceBags.map(priceBag=>priceBag.productNumber).reduce((a,b)=>a+ b)
      return price * totalProductNumber;
  })
  const total = productsTotalPrices.reduce((a,b)=>a+b);
  return total;
}
