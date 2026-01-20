import {lazy, type JSX} from "react";
import * as React from "react";
import {Route} from "react-router-dom";

type Route = {
    path: string;
    element: React.LazyExoticComponent<() => JSX.Element>;
    nested?: Route[]
}

const routes: Route[] = [
    {
        path: "",
        element: lazy(() => import("./../pages/HomeTemplate")),
        nested: [
            {
                path: "",
                element: lazy(() => import("./../pages/HomeTemplate/Home")),
            }
        ]
    },
    {
        path: "admin",
        element: lazy(() => import("./../pages/AdminTemplate")),
        nested: [
            {
                path: "dashboard",
                element: lazy(() => import("./../pages/AdminTemplate/Dashboard"))
            }
        ]
    },
    {
        path: "auth",
        element: lazy(() => import("./../pages/AdminTemplate/Auth"))
    }
]

export const renderRoutes = () => {
    return routes.map((route) => {
        if(route.nested) {
            return (
                <Route key={route.path} path={route.path} element={<route.element/>}>
                    {route.nested.map((nestedRoute)=> (
                        <Route key={nestedRoute.path} path={nestedRoute.path} element={<nestedRoute.element/>}
                        />
                    ))}
                </Route>
            )
        }
        return <Route key={route.path} path={route.path} element={<route.element/>} />;
    })
}