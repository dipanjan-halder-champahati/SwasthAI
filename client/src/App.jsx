import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import { HealthProvider } from "./context/HealthContext";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePageRefined";
import LoginPage from "./pages/LoginPageRefined";
import SignupPage from "./pages/SignupPageRefined";
import DashboardPage from "./pages/DashboardPageRefined";
import PrescriptionPage from "./pages/PrescriptionPage";
import SymptomCheckerPage from "./pages/SymptomCheckerPage";
import HealthMemoryPage from "./pages/HealthMemoryPage";
import ReminderPage from "./pages/ReminderPage";
import ProfilePage from "./pages/ProfilePageRefined";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <LanguageProvider>
            <HealthProvider>
              <Toaster
                position="top-center"
                toastOptions={{
                  duration: 3000,
                  style: {
                    fontSize: "0.95rem",
                    lineHeight: "1.45",
                    padding: "1rem 1.25rem",
                    color: "var(--text-primary)",
                    background: "var(--surface-solid)",
                    backdropFilter: "blur(18px)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "18px",
                    boxShadow: "0 24px 50px -24px rgba(14, 165, 164, 0.28)",
                  },
                  success: {
                    iconTheme: {
                      primary: "#0f766e",
                      secondary: "#fff",
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: "#ef4444",
                      secondary: "#fff",
                    },
                  },
                }}
              />
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* Protected Routes with Layout */}
                <Route
                  element={
                    <ProtectedRoute>
                      <Layout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/prescription" element={<PrescriptionPage />} />
                  <Route path="/symptoms" element={<SymptomCheckerPage />} />
                  <Route path="/health-memory" element={<HealthMemoryPage />} />
                  <Route path="/reminders" element={<ReminderPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </HealthProvider>
          </LanguageProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
