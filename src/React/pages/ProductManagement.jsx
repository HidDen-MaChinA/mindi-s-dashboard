import DashBoardLayout from "../components/dashboard/layout";
import { useState, useEffect,useReducer  } from "react";
import { ProductsTable } from "../components/dashboard/ProductManagement/ProductsTable";
import { ProductsTableHeader } from "../components/dashboard/ProductManagement/ProductsTableHeader";
import { ProductsTableBody } from "../components/dashboard/ProductManagement/ProductsTableBody";
import ColorsInput from "../components/dashboard/ProductManagement/ColorsInput";
import CreateProductForm from "../components/dashboard/ProductManagement/CreateProductForm";
import Modal from "../components/Modal";
import { ProductTableRow } from "../components/dashboard/ProductManagement/ProductTableRow";


const reducer = (state, action)=>{
  switch(action.type){
    case("SET_REFERENCE"):
      return {
        ...state, reference: action.value
      }
    case("SET_STOCK"):
      return {
        ...state, stock: parseInt(action.value)
      }
    case("SET_PRICE"):
      return {
        ...state, price: action.value
      }
    case("SET_TYPE"):
      return {
        ...state, type: action.value
      }
    case("SET_IMAGE"):
      return {
        ...state, image: action.value
      }
    case("FLUSH"):
      return productInitialState;
      
  }
}
const productInitialState = {
  image: null,
  reference: "",
  stock: 0,
  price: 0,
  type: ""
}

export default function ProductManagement() {
  const [productFormState, productFormDispatch] = useReducer(reducer, productInitialState);
  const [id, setId] = useState(1);
  const [search, setSearch] = useState("");
  const [shouldReRender, setShouldReRender] = useState([]);
  const initialColorsState = [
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
  ]
  const [colors, setColors] = useState(initialColorsState);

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
    productFormState.image.arrayBuffer().then((buff)=>{
    window.dashboard
      .createProduct({
        reference: productFormState.reference,
        stock: parseInt(productFormState.stock),
        price: parseInt(productFormState.price),
        type: productFormState.type,
        colors: colors,
        image: buff
      })
      .then(() => {
        setId((_) => _ + 1);
        productFormDispatch({type: "FLUSH"});
        setColors(initialColorsState)
      });
    })
  };

  useEffect(() => {
    window.dashboard.findAllProducts().then((data) => {
      setProductsFound(data);
    });
  }, [id, shouldReRender]);

  return (
    <DashBoardLayout focused="Products">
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
        <Modal button={
          <CreateProductButton>
            Create
          </CreateProductButton>
        }>
          <CreateProductForm
            addNewColor={addNewColor}
            colors={colors}
            removeColor={removeColor}
            setColors={setColors}
            onSubmit={saveProduct}
            state={productFormState}
            dispatch={productFormDispatch}
          />
        </Modal>
      </div>
      <div className="p-2">
        <ProductsTable>
          <ProductsTableHeader>
            <th></th>
            <th className="text-left">Reference & Price</th>
            <th className="text-left">Type</th>
            <th>Stock</th>
            <th>Colors</th>
            <th>Actions</th>
          </ProductsTableHeader>
          <ProductsTableBody>
            {productsFound.filter((product)=>product.reference.match(search)).map((product) => {
              return (
                <ProductTableRow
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
    </DashBoardLayout>
  );
}

function CreateProductButton(props){
  return (
    <button {...props} className="duration-[500ms] py-2 px-3 hover:brightness-90 rounded-lg bg-blue-500 text-white" />
  )
}
