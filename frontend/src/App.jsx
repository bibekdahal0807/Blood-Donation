import { Routes, Route } from "react-router-dom"
import LandingPage from "./pages/public/LandingPage"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import ProtectedRoute from "./routes/ProtectedRoute"
import RootRedirect from "./routes/RootRedirect"
import DonorDashboard from "./pages/donor/DonorDashboard"
import RequesterDashboard from "./pages/requester/RequesterDashboard"
import AdminDashboard from "./pages/admin/AdminDashboard"
import DonorProfile from "./pages/donor/DonorProfile"
import DonateBlood from "./pages/donor/DonateBlood"
import CreateRequest from "./pages/requester/CreateRequest"
import MyRequests from "./pages/requester/MyRequests"
import Inventory from "./pages/admin/Inventory"
import ManageRequests from "./pages/admin/ManageRequests"

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<RootRedirect />} />

      <Route
        path="/donor/dashboard"
        element={
          <ProtectedRoute allowedRoles={["DONOR"]}>
            <DonorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/requester/dashboard"
        element={
          <ProtectedRoute allowedRoles={["REQUESTER"]}>
            <RequesterDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/donor/profile"
        element={
          <ProtectedRoute allowedRoles={["DONOR"]}>
            <DonorProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/donor/donate"
        element={
          <ProtectedRoute allowedRoles={["DONOR"]}>
            <DonateBlood />
          </ProtectedRoute>
        }
      />

      <Route
        path="/requester/request"
        element={
          <ProtectedRoute allowedRoles={["REQUESTER"]}>
            <CreateRequest />
          </ProtectedRoute>
        }
      />

      <Route
        path="/requester/requests"
        element={
          <ProtectedRoute allowedRoles={["REQUESTER"]}>
            <MyRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/inventory"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Inventory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <ManageRequests />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
