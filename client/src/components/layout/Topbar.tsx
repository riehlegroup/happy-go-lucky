import { useBreadcrumbs } from "@/hooks/useBreadcrumbs";
import { Home } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router-dom";
import { UserMenu } from "./UserMenu";

export function Topbar() {
  const breadcrumbs = useBreadcrumbs();

  return (
    <header className="border-border bg-card flex h-[52px] shrink-0 items-center justify-between border-b px-6 lg:px-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-[13px]">
          {breadcrumbs.map((crumb, index) => {
            const isFirst = index === 0;
            const isLast = index === breadcrumbs.length - 1;

            return (
              <Fragment key={`${crumb.label}-${index}`}>
                {!isFirst && (
                  <li aria-hidden="true" className="text-muted-foreground/70 select-none">
                    /
                  </li>
                )}
                <li className="flex items-center">
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="text-foreground font-semibold"
                    >
                      {crumb.label}
                    </span>
                  ) : crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 font-medium transition-colors"
                    >
                      {isFirst && <Home className="size-3.5 shrink-0" />}
                      <span>{crumb.label}</span>
                    </Link>
                  ) : (
                    <span className="text-muted-foreground font-medium">
                      {crumb.label}
                    </span>
                  )}
                </li>
              </Fragment>
            );
          })}
        </ol>
      </nav>

      <UserMenu />
    </header>
  );
}
