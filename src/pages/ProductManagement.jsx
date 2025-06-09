import DashBoardLayout from "../components/dashboard/layout";
import { useState, useEffect } from "react";

export default function ProductManagement() {
  const [reference, setReference] = useState("");
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [id, setId] = useState(1);
  const [productsFound, setProductsFound] = useState([
    {
        id: 1,
        reference: "FCDFD",
        stock: 2,
        description: "something",
        type: "macramer",
      }
  ]);

  const saveProduct = (e) => {
    e.preventDefault();
    window.products
      .createProduct({
        id: id,
        reference: reference,
        stock: stock,
        description: description,
        type: type,
      })
      .then(() => {
        setId((_) => _ + 1);
      });
  };

  useEffect(() => {
    window.dashboard.getAllProducts().then((data) => {
      setProductsFound(data);
    });
  }, [id]);

  return (
    <DashBoardLayout>
      <form onSubmit={saveProduct}>
        <div>
          <h3>Reference</h3>
          <input
            type="text"
            onChange={(e) => setReference(e.target.value)}
          />{" "}
        </div>
        <div>
          <h3>Description</h3>
          <input
            type="text"
            onChange={(e) => setDescription(e.target.value)}
            name=""
            id=""
          />
        </div>
        <div>
          <h3>Type</h3>
          <input
            type="text"
            onChange={(e) => setType(e.target.value)}
            name=""
            id=""
          />
        </div>
        <div>
          <h3>stock</h3>
          <input
            type="number"
            onChange={(e) => setStock(e.target.value)}
            name=""
            id=""
          />
        </div>
        <button>save Product</button>
      </form>
        <button onClick={()=>{
            window.dashboard.promptCUProduct()
        }}>open modal</button>
      <div>
        {productsFound.map((product, index) => {
          return (
            <div key={index}>
              <h4>{product.reference}</h4>
              <div>{product.id}</div>
              <div>{product.description}</div>
              <div>{product.type}</div>
              <hr />
            </div>
          );
        })}
      </div>
    </DashBoardLayout>
  );
}
