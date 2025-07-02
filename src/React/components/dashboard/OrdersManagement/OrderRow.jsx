import Modal from "../../Modal";

export function OrderRow(props){
  const {order, setShouldReRender} = props;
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
  const deleteClickHandler = () => {
    return window.dashboard.deleteOrder(order).then(()=>{
      setShouldReRender([])
    });
  }
  console.log(order)
  return (
    <tr className="border-b">
      <td>
        <div className="flex flex-col">
          <span className="text-lg">{order.name}</span>
          <span className="text-md text-gray-500">
            {order.location.length === 0 ? "Not Specified" : order.location}
          </span>
        </div>
      </td>
      <td className="text-center">{order.price}</td>
      <td className="text-center">{order.products.length}</td>
      <td>
        <OrderStatus
          status={statues.find((status) => {
            return status.value === order.status;
          })}
        />
      </td>
      <td>
        <div className="flex justify-center gap-2">
          <button className="bg-blue-500 rounded-xl py-1 px-3 text-white shadow-md">
            Info
          </button>
          <Modal
            button={
              <button className="bg-red-500 rounded-xl py-1 px-3 text-white shadow-md">
                Delete
              </button>
            }
          >
            <div className="flex flex-col gap-2">
              <div>
                <span className="text-xl">Delete order</span>
              </div>
              <div>
                Are you sure you want to delete the order on the name of{" "}
                <span className="text-red-500 rounded-md">{order.name}</span>
                <div className="text-red-500 text-sm rounded-md">*remember that this action is definitif</div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={deleteClickHandler}
                  className="bg-red-500 rounded-xl py-1 px-3 text-white shadow-md"
                >
                  Confirm
                </button>
              </div>
            </div>
          </Modal>
        </div>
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
