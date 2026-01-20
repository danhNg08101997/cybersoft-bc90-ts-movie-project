import {Outlet} from "react-router-dom"


export default function HomeTemplate() {
    return (
        <div>
            <h1>Home Template</h1>
            <Outlet/>

        </div>
    );
}
