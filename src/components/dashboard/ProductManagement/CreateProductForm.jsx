import ColorsInput from "./ColorsInput";
import "./CreateProductForm.css";

export default function CreateProductForm(props) {
  const { state, dispatch, onSubmit, removeColor,addNewColor , colors, setColors } = props;
  const handleChange = (e, action) => {
      dispatch({ type: action, value: e.target.value });
  };
  return (
    <div className="create-product-form-wrapper">
      <div className="create-product-form">
        <form onSubmit={onSubmit} className="create-product-simple-inputs">
          <CreateProductInput
            value={state.reference}
            label={"Reference"}
            onChange={(e) => {
              handleChange(e, "SET_REFERENCE");
            }}
          />
          <CreateProductInput
            value={state.type}
            label={"type"}
            onChange={(e) => {
              handleChange(e, "SET_TYPE");
            }}
          />
          <CreateProductInput
            value={state.stock}
            label={"stock"}
            onChange={(e) => {
              handleChange(e, "SET_STOCK");
            }}
            type="number"
          />
          <TextArea
            value={state.description}
            label="Description"
            onChange={(e) => {
              handleChange(e, "SET_DESCRIPTION");
            }}
          />
          <button>save</button>
        </form>
        <div className="create-product-color-input-form-wrapper">
            <div className="create-product-color-input-form">
            <div className="add-new-color-btn-wrapper">
              <button onClick={addNewColor}>addColor</button>
            </div>
            {colors.map((color, i) => {
              return (
                <div key={"color-add-" + i}>
                  <ColorsInput color={color} setColors={setColors} />
                  <button onClick={() => removeColor(color.id)}>
                    remove color set
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function TextArea(props) {
  const { label } = props;
  return (
    <div className="create-product-input-wrapper">
      <span>{label}</span>
      <textarea
        rows={4}
        cols={10}
        name={label}
        type="text"
        {...{ ...props, label: undefined }}
      />
    </div>
  );
}

function CreateProductInput(props) {
  const { label } = props;
  return (
    <div className="create-product-input-wrapper">
      <span>{label}</span>
      <input type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}
