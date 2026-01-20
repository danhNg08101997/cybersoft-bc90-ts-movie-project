import {Outlet} from "react-router-dom";

export default function AdminTemplate() {
    return (
        <div>
            <h1>Admin Template</h1>
            <Outlet />
        </div>
    );
}

