import DashBoardLayout from "../components/dashboard/layout";
import { useState, useEffect } from "react";
import { Product } from "../components/dashboard/ProductManagement/Product";
import { ProductsWrapper } from "../components/dashboard/ProductManagement/ProductsWrapper";
import { ProductsTableHeader } from "../components/dashboard/ProductManagement/ProductsTableHeader";
import { ProductsTableBody } from "../components/dashboard/ProductManagement/ProductsTableBody";
import ColorsInput from "../components/dashboard/ProductManagement/ColorsInput";

export default function ProductManagement() {
  const [reference, setReference] = useState("");
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [id, setId] = useState(1);
  const [colors, setColors] = useState([
    {
      id: 1,
      name: "Color Name",
      colorFragments: [
        {
          id: 1,
          color: "#000000",
        },
      ],
    },
  ]);
  useEffect(()=>{
    console.log(colors)
  }, [colors])

  const [productsFound, setProductsFound] = useState([
    {
      reference: "FCDFD",
      stock: 2,
      description: "something",
      type: "macramer",
    },
  ]);

  const addNewColor = () => {
    const lastColorFragmentId = colors[colors.length - 1].id;
    setColors((colors) => {
      const newColors = [...colors];
      newColors.push({
        id: lastColorFragmentId + 1,
        name: "Color Name",
        colorFragments: [
          {
            id: 1,
            color: "#000000",
          },
        ],
      });
      return newColors;
    });
  };

  const removeColor = (id) => {
    if (colors.length === 1) {
      return;
    }
    const index = colors.findIndex((color) => {
      return color.id === id;
    });
    if (index < 0) {
      return;
    }
    if (index >= 0) {
      setColors((colors) => {
        const newColors = [...colors];
        newColors.splice(index, 1);
        return newColors;
      });
    }
  };
  const saveProduct = (e) => {
    e.preventDefault();
    window.products
      .createProduct({
        reference: reference,
        stock: stock,
        description: description,
        type: type,
        colors: colors,
      })
      .then(() => {
        setId((_) => _ + 1);
      });
  };

  useEffect(() => {
    window.products.findAllProducts().then((data) => {
      setProductsFound(data);
    });
  }, [id]);

  return (
    <DashBoardLayout focused="Products">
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
      {colors.map((color, i) => {
        return (
          <div
              key={"color-add-" + i}
          >
            <ColorsInput
              color={color}
              setColors={setColors}
            />
          <button onClick={()=>removeColor(color.id)}>remove color set</button>
          </div>
        );
      })}
      <button onClick={addNewColor}>add color set</button>
      <div style={{padding: "10px"}}>
        <ProductsWrapper>
            <ProductsTableHeader>
              <th>Reference</th>
              <th>Type</th>
              <th>Stock</th>
              <th>Colors</th>
            </ProductsTableHeader>
            <ProductsTableBody>
              {productsFound.map((product, index) => {
                return (
                  <Product
                    product={product}
                    variant={index % 2 === 0}
                    key={"productLine-" + product.id}
                  />
                );
              })}
            </ProductsTableBody>
        </ProductsWrapper>
      </div>
    </DashBoardLayout>
  );
}

