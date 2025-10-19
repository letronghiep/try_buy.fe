import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ProtectedBoundary from "./protected-boundary";

const pageModules = import.meta.glob("../pages/**/*.tsx");

function filePathToRoute(file: string) {
  let rel = file.replace(/^\.\.\/pages\//, "");
  rel = rel.replace(/\.tsx$/, "");
  const isProtected = /\.protected$/.test(rel);
  rel = rel.replace(/\.protected$/, "");

  // 404 or not found -> wildcard
  if (rel === "404" || rel === "not-found") {
    return { path: "*", isProtected };
  }

  // index -> root path "/"
  if (rel === "index") {
    return { path: "/", isProtected };
  }

  // Handle nested routes and dynamic segments
  const pathSegments = rel.split("/");

  // Convert dynamic segments: [id] -> :id
  const processedSegments = pathSegments.map((seg) =>
    seg.startsWith("[") && seg.endsWith("]") ? `:${seg.slice(1, -1)}` : seg
  );

  const path = processedSegments.join("/");
  const finalPath = path === "" ? "/" : `/${path}`;

  return {
    path: finalPath,
    isProtected,
  };
}
/**
 * Generate RouteObject[]: each pages -> 1 route lazy.
 */
export function generateAutoRoutes(): RouteObject[] {
  const routes: RouteObject[] = [];
  Object.entries(pageModules).forEach(([file, importer]) => {
    if (file.includes("/login") || file.includes("/register")) {
      return;
    }
    const { path, isProtected } = filePathToRoute(file);

    // Component lazy
    const Page = lazy(
      () => importer() as Promise<{ default: React.ComponentType<unknown> }>
    );

    const element = isProtected ? (
      <ProtectedBoundary>
        <Page />
      </ProtectedBoundary>
    ) : (
      <Page />
    );

    routes.push({
      path,
      element,
    });
  });
  // Ensure route "*" (404) is the last one
  routes.sort((a, b) => {
    if (a.path === "*") return 1;
    if (b.path === "*") return -1;
    return (a.path?.length ?? 0) - (b.path?.length ?? 0);
  });

  return routes;
}
