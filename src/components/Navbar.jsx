import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Drawer, Avatar, Dropdown } from "antd";
import { MenuOutlined, CloseOutlined, UserOutlined, LogoutOutlined, SettingOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import ThemeToggle from "./ThemeToggle";
import SettingsModal from "./SettingsModal";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/practice", label: "Practice" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About" },
];

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `relative px-1 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "text-spark-700 dark:text-spark"
            : "text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]"
        }`
      }
    >
      {({ isActive }) => (
        <span className="inline-flex flex-col items-center gap-1">
          {label}
          <span
            className={`h-0.5 w-full rounded-full transition-all ${
              isActive ? "bg-spark opacity-100" : "opacity-0"
            }`}
          />
        </span>
      )}
    </NavLink>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth/login");
  };

  const userMenuItems = [
    { key: "name", label: user?.name || "Student", disabled: true },
    { type: "divider" },
    {
      key: "logout",
      label: "Log out",
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[rgb(var(--border))] bg-[rgb(var(--bg))]/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 xs:px-5 md:px-8">
        <Link to="/" className="flex items-center gap-2.5 font-display">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-midnight-800 text-sm font-bold text-spark dark:bg-spark dark:text-midnight-900">
            mI
          </span>
          <span className="text-base font-bold tracking-tight text-[rgb(var(--text-primary))]">
            mockIQ
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <NavItem key={link.to} {...link} />
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle className="hidden xs:inline-flex" />
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="AI Settings"
            title="Configure AI practice settings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] text-[rgb(var(--text-primary))] transition hover:border-spark hover:text-spark"
          >
            <SettingOutlined className="text-base" />
          </button>
          {token ? (
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" trigger={["click"]}>
              <button
                type="button"
                className="hidden items-center gap-2 rounded-full border border-[rgb(var(--border))] py-1 pl-1 pr-3 text-sm font-medium text-[rgb(var(--text-primary))] hover:border-spark md:flex"
              >
                <Avatar size={26} className="bg-midnight-800 text-spark">
                  {(user?.name || "S")[0].toUpperCase()}
                </Avatar>
                {user?.name || "Student"}
              </button>
            </Dropdown>
          ) : (
            <Link
              to="/auth/login"
              className="hidden rounded-full bg-spark px-4 py-1.5 text-sm font-semibold text-midnight-900 transition hover:bg-spark-400 md:inline-block"
            >
              Log in
            </Link>
          )}

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border))] text-[rgb(var(--text-primary))] md:hidden"
          >
            <MenuOutlined />
          </button>
        </div>
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        style={{ width: 280 }}
        closeIcon={<CloseOutlined />}
        title={
          <span className="font-display font-bold text-midnight-800 dark:text-paper">mockIQ</span>
        }
      >
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-base font-medium ${
                  isActive
                    ? "bg-spark/15 text-spark-700"
                    : "text-[rgb(var(--text-primary))] hover:bg-black/5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="my-3 h-px bg-[rgb(var(--border))]" />

          <div className="flex items-center justify-between px-3">
            <span className="text-sm text-[rgb(var(--text-secondary))]">Appearance</span>
            <ThemeToggle />
          </div>

          <div className="my-3 h-px bg-[rgb(var(--border))]" />

          <div className="flex items-center justify-between px-3">
            <span className="text-sm text-[rgb(var(--text-secondary))]">AI Settings</span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setSettingsOpen(true);
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] text-[rgb(var(--text-primary))] transition hover:border-spark hover:text-spark"
            >
              <SettingOutlined className="text-base" />
            </button>
          </div>

          <div className="my-3 h-px bg-[rgb(var(--border))]" />

          {token ? (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                handleLogout();
              }}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-base font-medium text-coral-600 hover:bg-coral-50"
            >
              <LogoutOutlined /> Log out
            </button>
          ) : (
            <Link
              to="/auth/login"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-spark px-3 py-2.5 text-base font-semibold text-midnight-900"
            >
              <UserOutlined /> Log in
            </Link>
          )}
        </div>
      </Drawer>
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </header>
  );
}
