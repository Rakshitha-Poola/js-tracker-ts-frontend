import { Navigate } from "react-router-dom";

function parseJwt<T>(token: string): T | null {
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1] as string)) as T;
  } catch (error) {
    return null;
  }
}

interface adminType{
  email: string,
  exp: number
  iat: number
  role: string
}
const AdminRoute = ({ children }:any) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;

  const decoded = parseJwt<adminType>(token);
  console.log(decoded)
  if (!decoded || decoded.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
