import React from "react";
import ReactDOM from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App.jsx";
import { applyThemeToDocument, getInitialTheme } from "./context/ThemeContext";
import {
  getClerkPublishableKey,
  isClerkPublishableKeyConfigured,
} from "./utils/clerkConfig";
import "./index.css";

applyThemeToDocument(getInitialTheme());

const clerkPublishableKey = getClerkPublishableKey();
const shouldEnableClerk = isClerkPublishableKeyConfigured(clerkPublishableKey);
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById("root")).render(
  shouldEnableClerk ? (
    <ClerkProvider
      publishableKey={clerkPublishableKey}
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
      afterSignOutUrl="/"
    >
      {app}
    </ClerkProvider>
  ) : (
    app
  ),
);
