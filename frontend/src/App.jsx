import { Toaster } from "react-hot-toast";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

import MainLayout from "./layouts/MainLayout";

import ProtectedRoute from "./routes/ProtectedRoute";

import AuthProvider from "./context/AuthContext";

function App() {

  return (
    <AuthProvider>

      <Toaster />

       <BrowserRouter>

        <Routes>

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />

          <Route
            element={<MainLayout />}
          >

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

          </Route>

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}

export default App;