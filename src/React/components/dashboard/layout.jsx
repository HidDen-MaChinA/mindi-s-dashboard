import { href } from "react-router-dom";
import Sidebar from "./Sidebar";
import { SidebarLink } from "./Sidebar/SidebarLink";
import "./layout.css";
import { useEffect, useState } from "react";

export default function DashBoardLayout(props){
    const {children, focused, location} = props;
    const [focusedFound, setFocusedFound] = useState(null);
    useEffect(()=>{
        const temp = focused.split(">");
        const routeName = routeNames.find((routeName) => {
          return routeName.name === temp[0];
        }); 
        const toUse = {
            name: routeName.name,
            sub: routeName.subs.find(_=>_.name===temp[1])
        }
        setFocusedFound(toUse)
    }, [])
    const routeNames = [
      { name: "Analytics", href: "/", subs: [] },
      {
        name: "Products",
        href: "/products/management/local",
        subs: [
          { name: "Local", href: "/products/management/local" },
          {
            name: "Production ready",
            href: "/products/management/production-ready",
          },
          { name: "In Production", href: "/products/management/in-production" },
        ],
      }, { name: "Orders", href: "/orders/management", subs: [] },
    ];
    return(
        <div className="dashboard-layout">
            <Sidebar>
                {
                    focusedFound && routeNames.map((routeName, i)=>{
                        return <SidebarLink route={routeName} key={"sidebar-link-"+routeName.name+"-"+i} focused={focusedFound} />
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

