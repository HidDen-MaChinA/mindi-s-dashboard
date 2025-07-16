import "./SidebarLink.css";

export function SidebarLink(props){
    return (
        <a style={{backgroundColor: props.focused ? "white" : "", color: props.focused ? "var(--color-one-darker)" : ""}} className="sidebar-link" href={props.href}>
            {props.children}
        </a>
    )
}