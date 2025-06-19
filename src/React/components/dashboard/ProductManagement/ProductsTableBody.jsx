import "./ProductsTableBody.css";

export function ProductsTableBody(props){
    return (
        <tbody className="products-table-body">
            {props.children}
        </tbody>
    )
}