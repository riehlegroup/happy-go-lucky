import { AppLogo } from "@/components/common/AppLogo";
import { useActiveProject } from "@/context/ActiveProjectContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  adminNavigationItems,
  generalNavigationItems,
  projectFeatureNavigationItems,
} from "./configuration/navigation";
import { CurrentProjectSwitcher } from "./CurrentProjectSwitcher";
import { NavItem } from "./NavItem";

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
  const { isAdmin } = useAuth();
  const { activeProject } = useActiveProject();

  const hasVisibleProjectFeatures = projectFeatureNavigationItems.some(
    (item) =>
      !item.requiredFeature ||
      activeProject?.enabledFeatures?.includes(item.requiredFeature)
  );

  return (
    <aside
      aria-label="Main navigation"
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-in-out",
        isCollapsed ? "w-[68px] items-center px-3 py-5" : "w-64 px-4 py-5"
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          "flex shrink-0 items-center",
          isCollapsed ? "justify-center" : "w-full px-1"
        )}
      >
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          title="Happy Go Lucky"
        >
          <AppLogo className={isCollapsed ? "size-[34px]" : "size-7"} />
          {!isCollapsed && (
            <span className="truncate text-[15px] font-semibold text-sidebar-foreground">
              Happy Go Lucky
            </span>
          )}
        </Link>
      </div>

      {/* Navigation Content */}
      <nav className="mt-5 flex w-full flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto">
        {/* Global Navigation */}
        <div className="flex flex-col gap-1">
          {generalNavigationItems.map((item) => (
            <NavItem key={item.to} item={item} isCollapsed={isCollapsed} />
          ))}
        </div>

        {/* Visual divider */}
        <div className="border-t border-sidebar-border" />

        {/* Project-Scoped Block: Active Project + Project Features */}
        <div className="flex flex-col gap-4">
          <CurrentProjectSwitcher isCollapsed={isCollapsed} />

          {hasVisibleProjectFeatures && (
            <div className="flex flex-col gap-1">
              {!isCollapsed && (
                <p className="mb-0.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
                  Project Features
                </p>
              )}
              {projectFeatureNavigationItems.map((item) => (
                <NavItem key={item.to} item={item} isCollapsed={isCollapsed} />
              ))}
            </div>
          )}
        </div>

        {/* Administration Section (Admin only) */}
        {isAdmin && (
          <>
            <div className="border-t border-sidebar-border" />
            <div className="flex flex-col gap-1">
              {!isCollapsed && (
                <p className="mb-0.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
                  Administration
                </p>
              )}
              {adminNavigationItems.map((item) => (
                <NavItem key={item.to} item={item} isCollapsed={isCollapsed} />
              ))}
            </div>
          </>
        )}
      </nav>

      {/* Collapse Toggle Footer (fixed vertical position so it never jumps on click) */}
      <div className="mt-4 flex w-full shrink-0 border-t border-sidebar-border pt-3">
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex w-full items-center rounded-lg px-2.5 py-2 text-[13px] font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isCollapsed ? "justify-center" : "gap-2.5"
          )}
        >
          {isCollapsed ? (
            <ChevronsRight className="size-4 shrink-0" />
          ) : (
            <>
              <ChevronsLeft className="size-4 shrink-0" />
              <span className="truncate">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
