import "./ProductsWrapper.css";

export function ProductsWrapper(props){
  return (
    <div className="products-wrapper">
      <table {...{...props, className: `products-table ${props.className}`}}/>
    </div>
  )
}