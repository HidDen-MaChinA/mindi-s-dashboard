import Sidebar from "./Sidebar";
import { SidebarLink } from "./Sidebar/SidebarLink";
import "./layout.css";

export default function DashBoardLayout(props){
    const {children, focused, location} = props;
    const routeNames = [
      { name: "Analytics", href: "/" },
      { name: "Products", href: "/products/management" },
      { name: "Orders", href: "/orders/management" }
    ];
    return(
        <div className="dashboard-layout">
            <Sidebar>
                {
                    routeNames.map((routeName, i)=>{
                        return <SidebarLink href={routeName.href} key={"sidebar-link-"+routeName.name+"-"+i} focused={focused===routeName.name}>{routeName.name}</SidebarLink>
                    })
                }
            </Sidebar>
                <main className="dashboard-main">
                    <div className="border-b p-3 shadow-md">
                        <div className="text-xl">
                            {focused}
                            {location ? location.map((each)=>{
                                return <span> / {each} </span>
                            }) :
                            ""}
                        </div>
                    </div>
                    {children}
                </main>
        </div>
    );
}

