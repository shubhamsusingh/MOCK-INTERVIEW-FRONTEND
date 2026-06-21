import { Route, Routes, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import PublicLayout from "../layouts/PublicLayout";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import NotFound from "../pages/NotFound";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/Dashboard";
import DomainSelection from "../pages/DomainSelection";
import Interview from "../pages/Interview";
import Feedback from "../pages/Feedback";

// Only reachable when NOT authenticated (login / register).
const PublicOnlyRoute = () => {
  const token = useSelector((state) => state.auth.token);
  return !token ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

// Only reachable when authenticated.
const PrivateRoute = () => {
  const token = useSelector((state) => state.auth.token);
  return token ? <Outlet /> : <Navigate to="/auth/login" replace />;
};

const Navigation = () => {
  return (
    <Routes>
      {/* MARKETING / PUBLIC PAGES — open to everyone */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* AUTH PAGES — only when logged out */}
      <Route element={<PublicOnlyRoute />}>
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
      </Route>

      {/* APP PAGES — only when logged in */}
      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/practice" element={<DomainSelection />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/feedback" element={<Feedback />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Navigation;
