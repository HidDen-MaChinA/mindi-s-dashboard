export default function Sidebar(props){
    return (
      <div className="bg-blue-500 w-[250px] flex justify-between flex-col">
        <div>
          <div className="p-3 text-white">
            <div className="text-2xl">Mindi's</div>
            <div className="text-lg">Dashboard</div>
          </div>
          <div className="">{props.children}</div>
        </div>
        <div className="logout-wrapper">
          <button className="logout">Logout</button>
        </div>
      </div>
    );
}