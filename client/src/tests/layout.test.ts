import { describe, expect, it } from "vitest";
import { buildBreadcrumbs } from "@/hooks/useBreadcrumbs";
import { getUserInitials } from "@/components/layout/UserMenu";

describe("buildBreadcrumbs", () => {
  it("returns Home / Overview for /dashboard", () => {
    expect(buildBreadcrumbs("/dashboard")).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Overview" },
    ]);
  });

  it("includes the active project name on project feature routes", () => {
    expect(buildBreadcrumbs("/competition", "Vulnerability Forecaster")).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Vulnerability Forecaster" },
      { label: "Competition" },
    ]);
  });

  it("omits project crumb when no active project is selected", () => {
    expect(buildBreadcrumbs("/standups", null)).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Standups" },
    ]);
  });

  it("builds nested breadcrumbs for dynamic leaderboard routes", () => {
    expect(
      buildBreadcrumbs("/competition/42/leaderboard", "Vulnerability Forecaster")
    ).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Vulnerability Forecaster" },
      { label: "Competition", to: "/competition" },
      { label: "Leaderboard" },
    ]);
  });

  it("builds administration breadcrumbs", () => {
    expect(buildBreadcrumbs("/course-admin")).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Administration" },
      { label: "Courses & Terms" },
    ]);

    expect(buildBreadcrumbs("/user-admin")).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Administration" },
      { label: "Users" },
    ]);
  });

  it("handles trailing slashes and unknown routes gracefully", () => {
    expect(buildBreadcrumbs("/settings/")).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Account Settings" },
    ]);

    expect(buildBreadcrumbs("/some-new-page")).toEqual([
      { label: "Home", to: "/dashboard" },
      { label: "Some new page" },
    ]);
  });
});

describe("getUserInitials", () => {
  it("returns first and last initials for a full name", () => {
    expect(getUserInitials("Leonard Feifel", "leo@example.com")).toBe("LF");
  });

  it("returns first two letters for a single-word name", () => {
    expect(getUserInitials("Admin", "admin@example.com")).toBe("AD");
  });

  it("falls back to email when name is missing", () => {
    expect(getUserInitials(undefined, "student@uni.de")).toBe("ST");
  });

  it("falls back to U when both name and email are missing", () => {
    expect(getUserInitials()).toBe("U");
  });
});
