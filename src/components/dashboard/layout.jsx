import Sidebar from "./Sidebar";

export default function DashBoardLayout(props){
    const {children} = props;
    return(
        <div className="">
            <div>
                <Sidebar />
            </div>
            {children}
        </div>
    );
}