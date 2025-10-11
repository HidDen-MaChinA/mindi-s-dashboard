import { useEffect, useState } from "react";

export function SidebarLink(props){
    const {focused,route} = props
    const [opened, setOpened] = useState(focused.name === route.name);
    if(route.subs.length === 0){
        return (
          <a
            style={{
              backgroundColor: focused.name === route.name ? "white" : "",
              color: focused.name === route.name ? "var(--color-one)" : "white",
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
        <div>
            <button
              className="p-3 flex text-white items-center overflow-hidden relative w-full text-start"
              onClick={() => {
                setOpened((_) => !_);
              }}
            >
              {route.name}
              <div className="absolute right-3 flex flex-row gap-2">
                {
                  focused.name === route.name && <div className="w-[10px] mt-1 h-[10px] rounded-full bg-white" />
                }
                <img
                  src="/assets/angle-gauche.svg"
                  style={{
                      transform: opened ? "rotate(268deg)" : "rotate(180deg)"
                  }}
                  className="min-w-[15px] min-h-[15px] duration-[500ms] "
                  width={15}
                  height={15}
                  alt=""
                />
              </div>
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
                        ? "var(--color-one)"
                        : "white",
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