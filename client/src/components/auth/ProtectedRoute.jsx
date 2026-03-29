import { Loader2 } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useHealth } from "../../context/HealthContext";
import BrandLockup from "../branding/BrandLockup";

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const { isAuthenticated, loading } = useAuth();
  const { hydrated } = useHealth();

  if (loading || (isAuthenticated && !hydrated)) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="surface-card w-full max-w-md p-7 text-center sm:p-8">
          <div className="mx-auto flex justify-center">
            <BrandLockup size="md" />
          </div>

          <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-[var(--surface-highlight)] text-[var(--brand-strong)] shadow-[0_18px_34px_-24px_rgba(14,165,164,0.34)]">
            <Loader2 size={24} className="animate-spin" />
          </div>

          <h1 className="mt-5 text-xl font-semibold text-[var(--text-primary)]">
            Preparing your dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            Loading your theme, reminders, and care details so the page opens in
            the right state.
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
