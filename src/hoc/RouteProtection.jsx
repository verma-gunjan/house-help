import React from "react";
import LoginPage from "../component/auth_component/LoginPage";
const RouteProtection = (UserAuthenticated)=>{
    return function Protected(props){
        const token = true;
        return token? <UserAuthenticated {...props}/> : <LoginPage/>;
    }
}
export default RouteProtection;