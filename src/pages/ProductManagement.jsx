import DashBoardLayout from "../components/dashboard/layout";
import { useState, useEffect } from "react";
import { Product } from "../components/dashboard/ProductManagement/Product";
import { ProductsWrapper } from "../components/dashboard/ProductManagement/ProductsWrapper";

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
      <ProductsWrapper>
        {productsFound.map((product, index) => {
          return (
            <Product
              product={product}
              variant={index % 2 === 0}
              key={"productLine-" + product.id}
            />
          );
        })}
      </ProductsWrapper>
    </DashBoardLayout>
  );
}

function ColorsInput(props) {
  const { setColors, color } = props;
  const [colorFragments, setColorFragments] = useState(color.colorFragments);
  const [name, setName] = useState(color.name);
  const [timeoutId, setTimeoutId] = useState();
  useEffect(() => {
    setColors((colors) => {
      const newColors = [...colors];
      const index = newColors.findIndex((newColor) => {
        return newColor.id === color.id;
      });
      newColors[index] = { ...color, name: name, colorFragments: colorFragments };
      return newColors;
    });
  }, [colorFragments, name]);
  
  useEffect(()=>{
    setColorFragments(color.colorFragments);
    setName(color.name)
  }, [color])

  const addNewColorFragment = () => {
    const lastColorFragmentId = colorFragments[colorFragments.length - 1].id;
    setColorFragments((colorFragments) => {
      const newColorFragments = [...colorFragments];
      newColorFragments.push({
        id: lastColorFragmentId + 1,
        color: "#000000",
      });
      return newColorFragments;
    });
  };

  const removeColorFragment = (id) => {
    const index = colorFragments.findIndex((colorFragment) => {
      return colorFragment.id === id;
    });
    if (colorFragments.length === 1) {
      return;
    }
    if (index < 0) {
      return colorFragments;
    }
    if (index >= 0) {
      setColorFragments((colorFragments) => {
        const newColorFragments = [...colorFragments];
        newColorFragments.splice(index, 1);
        return newColorFragments;
      });
    }
  };

  const onChangeHandler = (color, id) => {
    if(timeoutId !== undefined){
      clearTimeout(timeoutId);
    }
    const value = setTimeout(()=>{
      setColorFragments((colorFragments) => {
        const index = colorFragments.findIndex((colorFragment) => {
          return colorFragment.id === id;
        });

        if (index < 0) {
          return colorFragments;
        }
        if (index >= 0) {
          const newColorFragments = [...colorFragments];
          newColorFragments[index] = {
            id: id,
            color: color,
          };
          return newColorFragments;
        }
        return colorFragments;
      });
    }, 1000)
    setTimeoutId(value);
  };
  return (
    <div style={{ border: "2px solid black" }}>
      <div>name</div>
      <input
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      {color.colorFragments.map((colorFragment, index) => {
        return (
          <ColorInput
            value={colorFragment.color}
            onRemoveEventHandler={removeColorFragment}
            id={colorFragment.id}
            label={"color " + (index + 1)}
            key={colorFragment + index}
            onChangeHandler={onChangeHandler}
          />
        );
      })}
      <button onClick={addNewColorFragment}>Add Color</button>
    </div>
  );
}

function ColorInput(props) {
  const { label, value,onChangeHandler, onRemoveEventHandler, id } = props;
  return (
    <div>
      <span>{label}</span>
      <input
        onChange={(e) => {
          onChangeHandler(e.target.value, id);
        }}
        value={value}
        type="color"
        name=""
        id=""
      />
      <button
        onClick={() => {
          onRemoveEventHandler(id);
        }}
      >
        remove
      </button>
    </div>
  );
}
