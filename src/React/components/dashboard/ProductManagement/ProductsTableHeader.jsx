export function ProductsTableHeader(props){
    return (
        <thead>
            <tr className="sticky top-0 p-3 border-b border-b-gray-400 z-10">
                {props.children}
            </tr>
        </thead>
    )
}