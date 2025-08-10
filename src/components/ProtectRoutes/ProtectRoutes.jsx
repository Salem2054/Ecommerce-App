import { Navigate } from "react-router-dom";

function ProtectRoutes(props) {
  if (localStorage.getItem("userToken") !== null) {
    // If user is logged in, allow access to all routes
    return props.children;
  } else {
    // If user is not logged in, redirect to login page
    return <Navigate to="/login" />;
  }
}

export default ProtectRoutes;
