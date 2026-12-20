import { useEffect, useState } from "react";
import SiteHeader from "./components/SiteHeader";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import HomePage from "./pages/HomePage";
import MasterLoginPage from "./pages/MasterLoginPage";
import MasterDashboardPage from "./pages/MasterDashboardPage";

const SESSION_KEY = "together.session";
const dashboardPages = new Set(["dashboard", "connect-account", "trades", "history", "calculator", "traders", "settings"]);
const masterPages = new Set(["master-dashboard"]);

function pageFromPath() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/login" || path === "/register") return path.slice(1);
  if (path === "/master/login") return "master-login";
  if (path === "/master/dashboard") return "master-dashboard";
  if (path === "/dashboard") return "dashboard";
  if (path.startsWith("/dashboard/")) {
    const subpage = path.slice("/dashboard/".length);
    return dashboardPages.has(subpage) ? subpage : "dashboard";
  }
  return "home";
}

function sessionIsValid(session) {
  if (!session?.token || !session.user?.id) return false;
  try {
    const payload = JSON.parse(atob(session.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp === "number" && payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

function readSession() {
  try {
    const session = JSON.parse(window.localStorage.getItem(SESSION_KEY) || "null");
    if (sessionIsValid(session)) return session;
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
  }
  return null;
}

function initialPage() {
  const page = pageFromPath();
  if (dashboardPages.has(page) && !sessionIsValid(readSession())) {
    window.history.replaceState({}, "", "/login");
    return "login";
  }
  return page;
}

function pathForPage(page) {
  if (page === "home") return "/";
  if (page === "master-login") return "/master/login";
  if (page === "master-dashboard") return "/master/dashboard";
  if (dashboardPages.has(page)) return page === "dashboard" ? "/dashboard" : `/dashboard/${page}`;
  return `/${page}`;
}

export default function App() {
  const [session, setSession] = useState(readSession);
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = pageFromPath();
      if (dashboardPages.has(nextPage) && !sessionIsValid(readSession())) {
        window.history.replaceState({}, "", "/login");
        setSession(null);
        setPage("login");
        return;
      }
      setPage(nextPage);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!session) return undefined;
    const expiryCheck = window.setInterval(() => {
      if (sessionIsValid(session)) return;
      window.localStorage.removeItem(SESSION_KEY);
      setSession(null);
      window.history.replaceState({}, "", "/login");
      setPage("login");
    }, 30_000);
    return () => window.clearInterval(expiryCheck);
  }, [session]);

  const navigate = (nextPage) => {
    const path = pathForPage(nextPage);
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (nextSession) => {
    const storedSession = {
      token: nextSession.token,
      user: {
        id: nextSession.user.id,
        name: nextSession.user.name,
        email: nextSession.user.email,
        trader_account: nextSession.user.trader_account || null,
      },
    };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(storedSession));
    setSession(storedSession);
    navigate("dashboard");
  };

  const updateSession = (update) => {
    setSession((current) => {
      if (!current) return current;
      const nextSession = typeof update === "function" ? update(current) : update;
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      return nextSession;
    });
  };

  const handleSignOut = () => {
    window.localStorage.removeItem(SESSION_KEY);
    setSession(null);
    navigate("home");
  };

  const handleMasterLogin = () => navigate("master-dashboard");
  const handleMasterInvalid = () => navigate("master-login");

  if (masterPages.has(page)) {
    return (
      <div className="app-shell">
        <MasterDashboardPage
          onMasterInvalid={handleMasterInvalid}
          onNavigate={navigate}
        />
      </div>
    );
  }

  if (dashboardPages.has(page)) {
    if (!sessionIsValid(session)) {
      return (
        <div className="app-shell">
          <SiteHeader onNavigate={navigate} activePage="login" />
          <AuthPage key="login" mode="login" onLogin={handleLogin} onNavigate={navigate} />
        </div>
      );
    }
    return (
      <div className="app-shell">
        <DashboardPage
          activePage={page}
          onNavigate={navigate}
          onSignOut={handleSignOut}
          session={session}
          setSession={updateSession}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <SiteHeader onNavigate={navigate} activePage={page} />
      {page === "home" && <HomePage onNavigate={navigate} />}
      {page === "master-login" && <MasterLoginPage onMasterLogin={handleMasterLogin} />}
      {["login", "register"].includes(page) && (
        <AuthPage key={page} mode={page} onLogin={handleLogin} onNavigate={navigate} />
      )}
    </div>
  );
}
