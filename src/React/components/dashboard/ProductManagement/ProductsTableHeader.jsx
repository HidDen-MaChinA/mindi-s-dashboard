import "./ProductsTableHeader.css";


export function ProductsTableHeader(props){
    return (
        <thead>
            <tr className="products-table-header">
                {props.children}
            </tr>
        </thead>
    )
}