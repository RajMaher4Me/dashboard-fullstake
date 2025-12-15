import { lazy } from "react";

export const Login = lazy(() => import("./Login"));
export const Register = lazy(() => import("./Register"));
export const Home = lazy(() => import("./Home"));
export const NotFound = lazy(() => import("./NotFound"));
export const Dashboard = lazy(() => import("./Dashboard").then(module => ({ default: module.Dashboard })));