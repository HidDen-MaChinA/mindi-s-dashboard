import "./sidebar.css"

export default function Sidebar(props){
    return (
      <div className="sidebar-wrapper">
        <div>
          <div className="Logo">Mindi's</div>
          <div className="app-type">Dashboard</div>
        </div>
        <div className="links">
            {props.children}
        </div>
        <div className="logout-wrapper">
            <button className="logout">
               Logout
            </button>
        </div>
      </div>
    );
}