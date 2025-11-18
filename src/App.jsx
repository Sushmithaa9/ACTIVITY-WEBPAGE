import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState } from "react";

function ProtectedRoute({ loggedIn, children }) {
  return loggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>

        <nav>
          <Link to="/" style={{ marginRight: 10 }}>Home</Link>
          <Link to="/dashboard" style={{ marginRight: 10 }}>Dashboard</Link>
          <Link to="/login">Login</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={() => setLoggedIn(true)} />} />

          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute loggedIn={loggedIn}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

/* Pages */
function Home() {
  return <h1>Home Page</h1>;
}

function Login({ onLogin }) {
  return (
    <>
      <h1>Login</h1>
      <button onClick={onLogin}>Login</button>
    </>
  );
}

/* Dashboard + Nested Routes */
function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>

      <nav>
        <Link to="profile" style={{ marginRight: 10 }}>Profile</Link>
        <Link to="settings" style={{ marginRight: 10 }}>Settings</Link>
        <Link to="notifications">Notifications</Link>
      </nav>

      <Routes>
        <Route path="profile" element={<div>Profile Page</div>} />
        <Route path="settings" element={<div>Settings Page</div>} />
        <Route path="notifications" element={<div>Notifications Page</div>} />
      </Routes>
    </>
  );
}
