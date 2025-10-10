import { useEffect, useState } from "react";

export function SidebarLink(props){
    const {focused,route} = props
    const [opened, setOpened] = useState(focused.name === route.name);
    if(route.subs.length === 0){
        return (
          <a
            style={{
              backgroundColor: focused.name === route.name ? "white" : "",
              color: focused ? "black" : "",
            }}
            className="text-white p-3 flex w-full"
            href={route.href}
          >
            {route.name}
          </a>
        );
    }
    return (
      <div>
        <div 
            style={{
              backgroundColor: focused.name === route.name ? "white" : "",
              color: focused ? "black" : "",
            }}
        >
            <button
              className="p-3 flex items-center overflow-hidden relative w-full text-start"
              onClick={() => {
                setOpened((_) => !_);
              }}
            >
              {route.name}
              <img
                src="/assets/angle-gauche.svg"
                style={{
                    transform: opened ? "rotate(268deg)" : "rotate(180deg)"
                }}
                className="min-w-[15px] min-h-[15px] duration-[500ms] absolute right-3"
                width={15}
                height={15}
                alt=""
              />
        </button>

        </div>
        {opened && (
          <div className="[&_div]:pl-6">
            {route.subs.map((subroute, i) => {
              return (
                <div
                  className="w-full py-2 relative"
                  style={{
                    backgroundColor:
                      focused.name === route.name &&
                      focused.sub.name === subroute.name
                        ? "#eaeaea"
                        : "",
                    color:
                      focused.name === route.name &&
                      focused.sub.name === subroute.name
                        ? "var(--color-one-darker)"
                        : "",
                  }}
                >
                  <a
                    className="block w-full h-full"
                    key={"subroute-" + subroute.name + "-" + i}
                    href={subroute.href}
                  >
                    {subroute.name}
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
}