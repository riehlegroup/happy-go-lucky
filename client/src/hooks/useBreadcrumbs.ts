import { useActiveProject } from "@/context/ActiveProjectContext";
import { useLocation } from "react-router-dom";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

/**
 * helper to derive the breadcrumb trail from a pathname and optional active project name.
 */
export function buildBreadcrumbs(
  pathname: string,
  activeProjectName?: string | null
): BreadcrumbItem[] {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const home: BreadcrumbItem = { label: "Home", to: "/dashboard" };
  const projectCrumb: BreadcrumbItem[] = activeProjectName
    ? [{ label: activeProjectName }]
    : [];

  if (normalizedPath === "/dashboard" || normalizedPath === "/") {
    return [home, { label: "Overview" }];
  }

  if (normalizedPath === "/course-participation") {
    return [home, { label: "Course Management" }];
  }

  if (/^\/competition\/[^/]+\/leaderboard$/.test(normalizedPath)) {
    return [
      home,
      ...projectCrumb,
      { label: "Competition", to: "/competition" },
      { label: "Leaderboard" },
    ];
  }

  if (normalizedPath === "/competition") {
    return [home, ...projectCrumb, { label: "Competition" }];
  }

  if (normalizedPath === "/standups") {
    return [home, ...projectCrumb, { label: "Standups" }];
  }

  if (normalizedPath === "/happiness") {
    return [home, ...projectCrumb, { label: "Happiness" }];
  }

  if (normalizedPath === "/code-activity") {
    return [home, ...projectCrumb, { label: "Code Activity" }];
  }

  if (normalizedPath === "/project-config") {
    return [home, ...projectCrumb, { label: "Project Config" }];
  }

  if (normalizedPath === "/course-admin") {
    return [home, { label: "Administration" }, { label: "Courses & Terms" }];
  }

  if (normalizedPath === "/user-admin") {
    return [home, { label: "Administration" }, { label: "Users" }];
  }

  if (normalizedPath === "/settings") {
    return [home, { label: "Account Settings" }];
  }

  if (normalizedPath === "/user-panel") {
    return [home, { label: "Profile & Credentials" }];
  }

  const fallbackLabel = normalizedPath
    .split("/")
    .filter(Boolean)
    .pop()
    ?.replace(/-/g, " ");

  return [
    home,
    {
      label: fallbackLabel
        ? fallbackLabel.charAt(0).toUpperCase() + fallbackLabel.slice(1)
        : "Overview",
    },
  ];
}

export function useBreadcrumbs(): BreadcrumbItem[] {
  const { pathname } = useLocation();
  const { activeProject } = useActiveProject();

  return buildBreadcrumbs(pathname, activeProject?.projectName);
}
