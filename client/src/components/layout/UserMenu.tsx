import { useAuth } from "@/context/AuthContext";
import { LogOut, Settings, User as UserIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function getUserInitials(name?: string, email?: string): string {
	const trimmedName = name?.trim();
	if (trimmedName) {
		const parts = trimmedName.split(/\s+/);
		if (parts.length >= 2) {
			return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
		}
		return trimmedName.slice(0, 2).toUpperCase();
	}
	if (email) {
		return email.slice(0, 2).toUpperCase();
	}
	return "U";
}

export function UserMenu() {
	const { user, isAdmin, logout } = useAuth();
	const navigate = useNavigate();

	const initials = getUserInitials(user?.name, user?.email);
	const displayName = user?.name || user?.email || "User";
	const roleSubtitle = isAdmin ? "Admin" : "Student";

	const handleLogout = () => {
		logout();
		navigate("/login", { replace: true });
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<button
					type="button"
					aria-label="Open account menu"
					className="flex items-center gap-2.5 rounded-lg px-2 py-1 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<div className="hidden text-right sm:block">
						<p className="text-[13px] font-medium leading-tight text-foreground">{displayName}</p>
						<p className="text-[11px] leading-tight text-muted-foreground">{roleSubtitle}</p>
					</div>
					<div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
						{initials}
					</div>
				</button>
			</DropdownMenuTrigger>

			<DropdownMenuContent align="end" className="w-56">
				<DropdownMenuLabel>
					<div className="flex flex-col space-y-0.5">
						<p className="truncate text-sm font-medium leading-none">{displayName}</p>
						{user?.email && <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>}
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem onSelect={() => navigate("/user-panel")} className="cursor-pointer">
					<UserIcon className="mr-2 size-4" />
					<span>Profile &amp; Credentials</span>
				</DropdownMenuItem>
				<DropdownMenuItem onSelect={() => navigate("/settings")} className="cursor-pointer">
					<Settings className="mr-2 size-4" />
					<span>Account Settings</span>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem onSelect={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
					<LogOut className="mr-2 size-4" />
					<span>Logout</span>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
