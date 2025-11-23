import { useParams } from "react-router-dom";
import DashBoardLayout from "../components/dashboard/layout";
import { useEffect, useState } from "react";
import { CreateProductPriceInput } from "../components/dashboard/ProductManagement/CreateProductForm";
import { ProductsTable } from "../components/dashboard/ProductManagement/ProductsTable";
import { ProductsTableHeader } from "../components/dashboard/ProductManagement/ProductsTableHeader";
import { ProductsTableBody } from "../components/dashboard/ProductManagement/ProductsTableBody";
import { OrderMoreInfoProductTableRow } from "../components/dashboard/OrderMoreInfo/OrderMoreInfoProductTableRow";

export default function OrderMoreInfo(){
  const params = useParams();
  const [order, setOrder] = useState(null);
  const [inputState, setInputState] = useState(true);
  const [search, setSearch] = useState('');
  const [_, setShouldReRender] = useState([]);
  useEffect(() => {
    window.dashboard.findOrderById(params.id).then((res) => {
      console.log(res);
      setOrder(res);
    });
  }, []);
  return (
    <DashBoardLayout focused={"Orders"} location={["Update"]}>
      {order && (
        <div>
          <div className="flex">
            <div className="p-3 flex-1 flex-col gap-3 ">
              <OrderMoreInfoInput
                disabled={inputState}
                label={"Order name"}
                value={order.name}
              />
              <OrderMoreInfoInput
                disabled={inputState}
                label={"Delivery location"}
                value={order.location}
              />
              <CreateProductPriceInput
                disabled={inputState}
                label={"Price"}
                value={order.price}
              />
            </div>
            <div className="flex-1"></div>
          </div>
          <div className="p-2">
            <ProductsTable>
              <ProductsTableHeader>
                <th></th>
                <th className="text-left">Name & Price</th>
                <th className="text-left">Type</th>
                <th>Stock</th>
                <th>Colors</th>
                <th>Actions</th>
              </ProductsTableHeader>
              <ProductsTableBody>
                {order.products
                  .filter((product) => product.name.match(search))
                  .map((product) => {
                    return (
                      <OrderMoreInfoProductTableRow
                        setShouldReRender={setShouldReRender}
                        product={product}
                        key={"productLine-" + product.id}
                      />
                    );
                  })}
              </ProductsTableBody>
            </ProductsTable>
          </div>
        </div>
      )}
    </DashBoardLayout>
  );
}


function OrderMoreInfoInput(props) {
  const { label } = props;
  return (
    <div className="">
      <div>{label}</div>
      <input className="px-3 py-1 shadow-sm rounded-xl border w-full" type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}
