import { useActiveProject } from "@/context/ActiveProjectContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";
import { NavigationItem } from "./configuration/navigation";

interface NavItemProps {
  item: NavigationItem;
  isCollapsed: boolean;
}

export function NavItem({ item, isCollapsed }: NavItemProps) {
  const { isAdmin } = useAuth();
  const { activeProject } = useActiveProject();

  const isMissingFeature = item.requiredFeature !== undefined && !activeProject?.enabledFeatures?.includes(item.requiredFeature);
  const isMissingAdmin = Boolean(item.requiredAdmin) && !isAdmin;

  if (isMissingFeature || isMissingAdmin) {
    return null;
  }

  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      title={isCollapsed ? item.label : undefined}
      aria-label={isCollapsed ? item.label : undefined}
      className={({ isActive }) =>
        cn(
          "flex w-full items-center rounded-lg px-2.5 py-2 text-[13px] transition-colors",
          isCollapsed ? "justify-center" : "gap-2.5",
          isActive ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
            : "font-medium text-sidebar-muted hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
        )
      }
    >
      <Icon className="size-4 shrink-0" />
      {!isCollapsed && <span className="truncate">{item.label}</span>}
    </NavLink>
  );
}
