import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import posthog from "posthog-js";
import { PostHogErrorBoundary, PostHogProvider } from "@posthog/react";
import { App } from "./features/prototype/app";
import "./app/globals.css";

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST?.trim();
const posthogEnabled = Boolean(posthogToken && posthogHost);

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    defaults: "2026-08-30",
    capture_exceptions: true,
    // Pageviews for the hash routes are captured in the app shell.
    capture_pageview: false,
    capture_pageleave: true,
    logs: { serviceName: "doroboty-ai-web", environment: import.meta.env.MODE },
  });
} else if (import.meta.env.DEV) {
  const missing = posthogToken ? "VITE_PUBLIC_POSTHOG_HOST" : "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN";
  console.error(
    `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {posthogEnabled ? (
      <PostHogProvider client={posthog}>
        <PostHogErrorBoundary>
          <App />
        </PostHogErrorBoundary>
      </PostHogProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
);
