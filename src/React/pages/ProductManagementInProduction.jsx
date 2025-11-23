import { useEffect, useState } from "react";
import DashBoardLayout from "../components/dashboard/layout";
import { ProductsTable } from "../components/dashboard/ProductManagement/ProductsTable";
import { ProductsTableBody } from "../components/dashboard/ProductManagement/ProductsTableBody";
import { ProductsTableHeader } from "../components/dashboard/ProductManagement/ProductsTableHeader";
import { useProductClient } from "../../client/ProductClient";
import { ProductionProductTableRow } from "../components/dashboard/ProductManagement/ProductionProductTableRow";

export default function ProductManagementInProduction() {
  const [search, setSearch] = useState("");
  const [productsFound, setProductsFound] = useState([]);
  const [page, setPage] = useState(1);
  const ProductClient = useProductClient();
  useEffect(() => {
    ProductClient.findAll({ page: page }).then(setProductsFound);
  }, [page]);
  return (
    <DashBoardLayout focused="Products>In Production">
      <div className="flex flex-col">
        <div className="px-2 pt-2 flex justify-between">
          <div className="flex bg-blue-500 p-2 gap-2 rounded-xl  items-center">
            <div className="text-white">Search : </div>
            <input
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              type="text"
              className="border px-3 py-1 rounded-xl shadow-md text-black"
              placeholder="Product reference..."
            />
          </div>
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
              {productsFound
                .filter((product) => product.name.match(search))
                .map((product) => {
                  return (
                    <ProductionProductTableRow
                      product={product}
                      key={"production-produc-tline-" + product.id}
                    />
                  );
                })}
            </ProductsTableBody>
          </ProductsTable>
        </div>
      </div>
    </DashBoardLayout>
  );
}
