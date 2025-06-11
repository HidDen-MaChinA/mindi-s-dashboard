import "./ProductsWrapper.css";

export function ProductsWrapper(props){
  return (
    <ul {...{...props, className: `products-wrapper ${props.className}`}}/>
  )
}