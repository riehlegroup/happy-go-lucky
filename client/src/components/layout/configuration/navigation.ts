import { CourseFeature } from "@/types/CourseFeature";
import { type LucideIcon, Home, BookOpen, Trophy, Code2, Smile, MessageSquare, Folder, Users} from "lucide-react";

export type NavigationItem = {
  label: string;
  to: string;
  icon: LucideIcon;
  requiredFeature?: CourseFeature;
  requiredAdmin?: boolean;
};

export const generalNavigationItems: NavigationItem[] = [
  { label: "Home (Dashboard)", to: "/dashboard", icon: Home},
  { label: "Course Management", to: "/course-participation", icon: BookOpen},
];

export const projectFeatureNavigationItems: NavigationItem[] = [
    { label: "Competition", to: "/competition", icon: Trophy, requiredFeature: CourseFeature.COMPETITION },
    { label: "Code Activity", to: "/code-activity", icon: Code2, requiredFeature: CourseFeature.CODE_ACTIVITY },
    { label: "Happiness Index", to: "/happiness", icon: Smile, requiredFeature: CourseFeature.HAPPINESS_INDEX },
    { label: "Standups", to: "/standups", icon: MessageSquare, requiredFeature: CourseFeature.STANDUPS },
];

export const adminNavigationItems: NavigationItem[] = [
    { label: "Courses", to: "/course-admin", icon: Folder, requiredAdmin: true },
    { label: "Users", to: "/user-admin", icon: Users, requiredAdmin: true },
];