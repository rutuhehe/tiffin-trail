import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import MapSetup from './pages/MapSetup';
import TiffinOrders from './pages/TiffinOrders';
import Collectors from './pages/Collectors';
import RouteResults from './pages/RouteResults';
import RunHistory from './pages/RunHistory';

function AppShell() {
  const [navOpen, setNavOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu and return to the top whenever the page changes.
  useEffect(() => {
    setNavOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
      <div className="app-shell__main">
        <Header onMenuClick={() => setNavOpen(true)} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="map-setup" element={<MapSetup />} />
        <Route path="tiffin-orders" element={<TiffinOrders />} />
        <Route path="collectors" element={<Collectors />} />
        <Route path="route-results" element={<RouteResults />} />
        <Route path="run-history" element={<RunHistory />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
