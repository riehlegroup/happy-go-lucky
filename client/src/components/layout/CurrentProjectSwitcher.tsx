import { useActiveProject } from "@/context/ActiveProjectContext";
import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";

interface CurrentProjectSwitcherProps {
  isCollapsed: boolean;
}

export function CurrentProjectSwitcher({
  isCollapsed,
}: CurrentProjectSwitcherProps) {
  const { activeProject, projects, selectProjectById, isLoadingProjects } =
    useActiveProject();

  if (isCollapsed) {
    return null;
  }

  if (isLoadingProjects) {
    return (
      <div className="flex flex-col gap-1.5">
        <p className="text-sidebar-muted px-1 text-[11px] font-semibold tracking-wider uppercase">
          Current Project
        </p>
        <Skeleton className="h-[46px] w-full rounded-lg" />
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="flex flex-col gap-1.5">
        <p className="text-sidebar-muted px-1 text-[11px] font-semibold tracking-wider uppercase">
          Current Project
        </p>
        <div className="border-sidebar-border bg-background/60 text-sidebar-muted rounded-lg border border-dashed px-3 py-2.5 text-xs">
          <p>No project joined yet.</p>
          <Link
            to="/course-participation"
            className="text-primary mt-1 inline-block font-medium hover:underline"
          >
            Join a course →
          </Link>
        </div>
      </div>
    );
  }

  if (projects.length === 1) {
    return (
      <div className="flex flex-col gap-1.5">
        <p className="text-sidebar-muted px-1 text-[11px] font-semibold tracking-wider uppercase">
          Current Project
        </p>
        <div className="border-sidebar-border bg-background rounded-lg border px-3 py-2.5">
          <p className="text-sidebar-foreground truncate text-[13px] font-semibold">
            {activeProject?.projectName}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-sidebar-muted px-1 text-[11px] font-semibold tracking-wider uppercase">
        Current Project
      </p>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="border-sidebar-border bg-background hover:bg-sidebar-accent focus-visible:ring-ring flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <span className="text-sidebar-foreground min-w-0 truncate text-[13px] font-semibold">
              {activeProject?.projectName ?? "Select project"}
            </span>
            <ChevronDown className="text-sidebar-muted size-4 shrink-0" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-[224px]">
          <DropdownMenuLabel className="text-muted-foreground text-xs font-medium">
            Switch Project
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {projects.map((project) => {
            const isSelected = project.id === activeProject?.id;
            return (
              <DropdownMenuItem
                key={project.id}
                onSelect={() => selectProjectById(project.id)}
                className="flex cursor-pointer items-center justify-between gap-2"
              >
                <span className="truncate">{project.projectName}</span>
                <Check
                  className={cn(
                    "size-4 shrink-0 text-primary",
                    isSelected ? "opacity-100" : "opacity-0"
                  )}
                />
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
