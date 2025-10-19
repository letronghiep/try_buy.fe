import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

type Props = { children?: React.ReactNode };

export default function ProtectedBoundary({ children }: Props) {
  const accessToken = useSelector((s: RootState) => s.auth.accessToken);
  const loc = useLocation();
  if (!accessToken)
    return <Navigate to="/login" replace state={{ from: loc }} />;
  return children ?? <Outlet />;
}
