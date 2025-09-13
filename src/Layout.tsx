/**
 * Layout component for SSG
 * This component provides the common layout structure for all pages
 */

import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { SEOHead } from "./components/seo4-head";
import { Toaster } from "./components/ui/sonner";
import { routes as routeConfig } from "./router";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const handleNavigate = (path: string) => {
    navigate(path);
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  };

  // Find the current route configuration for SEO data
  const findRoute = (path: string) => {
    // Handle dynamic routes
    if (path.startsWith("/articles/") && path.split("/").length === 3) {
      return routeConfig.find((route) => route.path === "/articles");
    }
    if (path.startsWith("/events/") && path.split("/").length === 3) {
      return routeConfig.find((route) => route.path === "/events");
    }
    if (path.startsWith("/careers/") && path.split("/").length === 3) {
      return routeConfig.find((route) => route.path === "/careers");
    }

    return (
      routeConfig.find((route) => {
        if (route.exact) {
          return route.path === path;
        }
        return path.startsWith(route.path);
      }) || routeConfig.find((route) => route.path === "/404")
    );
  };

  const currentRoute = findRoute(currentPath);

  return (
    <div className="min-h-screen flex flex-col">
      {currentRoute && (
        <SEOHead
          title={currentRoute.title}
          description={currentRoute.description}
          keywords={currentRoute.keywords}
          canonical={`https://tepasolutions.asia${currentPath}`}
          ogType="website"
          ogImage="https://tepasolutions.asia/images/og-tepa-solutions.jpg"
          author="Tepa Solutions"
          modifiedTime={new Date().toISOString()}
        />
      )}

      <Navigation navigate={handleNavigate} currentPath={currentPath} />

      <main className="pt-16 flex-1" role="main">
        <Outlet />
      </main>

      <Footer
        onNavigate={(section) => {
          if (section.startsWith("#")) {
            if (typeof document !== "undefined") {
              document
                .querySelector(section)
                ?.scrollIntoView({ behavior: "smooth" });
            }
          } else if (section.startsWith("/")) {
            handleNavigate(section);
          } else {
            handleNavigate(`/${section}`);
          }
        }}
      />

      <Toaster />
    </div>
  );
}
