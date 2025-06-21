import Sidebar from "./Sidebar";
import { SidebarLink } from "./Sidebar/SidebarLink";
import "./layout.css";

export default function DashBoardLayout(props){
    const {children, focused} = props;
    const routeNames = ["Products", "Orders"];
    return(
        <div className="dashboard-layout">
            <Sidebar>
                {
                    routeNames.map((routeName, i)=>{
                        return <SidebarLink key={"sidebar-link-"+routeName+"-"+i} focused={focused===routeName}>{routeName}</SidebarLink>
                    })
                }
            </Sidebar>
            <main className="dashboard-main">
                {children}
            </main>
        </div>
    );
}

