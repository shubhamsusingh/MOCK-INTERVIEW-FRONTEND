import { useEffect } from "react";
import { useSelector } from "react-redux";
import { ConfigProvider, App as AntApp, theme as antdTheme } from "antd";
import Navigation from "./components/Navigation";

function App() {
  const mode = useSelector((state) => state.theme.mode);
  const isDark = mode === "dark";

  // Toggle the `dark` class on <html> so Tailwind's `dark:` variants and
  // our CSS variables (see index.css) switch together.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#FFB703",
          colorLink: "#FFB703",
          colorSuccess: "#2EC4B6",
          colorError: "#E76F51",
          borderRadius: 10,
          fontFamily:
            "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
          colorBgBase: isDark ? "#0B1120" : "#FAF9F6",
        },
        components: {
          Layout: { bodyBg: "transparent", headerBg: "transparent" },
        },
      }}
    >
      <AntApp>
        <Navigation />
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
