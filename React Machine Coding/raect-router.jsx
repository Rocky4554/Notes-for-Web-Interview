//dashboard.jsx

import { Outlet, Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      {/* Navbar for Child Pages */}
      <nav>
        <Link to="home">Home</Link> | 
        <Link to="profile">Profile</Link> | 
        <Link to="settings">Settings</Link>
      </nav>

      {/* Child components will render here */}
      <Outlet />
    </div>
  );
}

//////////////

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/reset-password" element={<ResetPassword />} />

    {/* Parent route */}
    <Route
      path="/dashboard"
      element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      }
    >
      {/* Nested child routes */}
      <Route path="home" element={<Home />} />
      <Route path="profile" element={<Profile />} />
      <Route path="settings" element={<Settings />} />

      {/* optional default page */}
      <Route index element={<Home />} />
    </Route>
  </Routes>
</BrowserRouter>
