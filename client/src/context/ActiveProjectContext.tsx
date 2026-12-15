import ProjectStorage from "@/services/storage/project";
import { ProjectDto } from "@/types/models";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import projectsApi from "@/services/api/projects";

interface ActiveProjectContextType {
	activeProject: ProjectDto | null;
	projects: ProjectDto[];
	setActiveProject: (project: ProjectDto | null) => void;
	selectProjectById: (projectId: number) => void;
	isLoadingProjects: boolean;
	refreshProjects: () => Promise<void>;
}

const ActiveProjectContext = createContext<ActiveProjectContextType | undefined>(undefined);

export const ActiveProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [activeProject, setActiveProject] = useState<ProjectDto | null>(null);
	const [projects, setProjects] = useState<ProjectDto[]>([]);
	const [isLoadingProjects, setIsLoadingProjects] = useState<boolean>(false);
	const { isAuthenticated, user } = useAuth();

	const selectProjectById = (projectId: number) => {
		const selectedProject = projects.find((project) => project.id === projectId) || null;
    if (!selectedProject) {
      return; // If the project is not found, do nothing
    }
		setActiveProject(selectedProject);
    ProjectStorage.getInstance().setSelectedProjectId(selectedProject.id);
	};

	const loadProjectsForEmail = useCallback(async (email: string, isCancelled?: () => boolean) => {
		setIsLoadingProjects(true);
		try {
			const fetchedProjects = await projectsApi.getUserProjects(email);
			if (isCancelled?.()) return;

			setProjects(fetchedProjects);
			if (fetchedProjects.length > 0) {
				const selectedProjectId = ProjectStorage.getInstance().getSelectedProjectId();
				const selectedProject =
					fetchedProjects.find((project) => project.id === selectedProjectId) || fetchedProjects[0];
				setActiveProject(selectedProject);
			} else {
				setActiveProject(null);
			}
		} catch (error) {
			if (isCancelled?.()) return;
			console.error("Error fetching user projects:", error);
			setProjects([]);
			setActiveProject(null);
		} finally {
			if (!isCancelled?.()) {
				setIsLoadingProjects(false);
			}
		}
	}, []);

	const refreshProjects = useCallback(async () => {
		if (!isAuthenticated || !user?.email) {
			setProjects([]);
			setActiveProject(null);
			return;
		}
		await loadProjectsForEmail(user.email);
	}, [isAuthenticated, user?.email, loadProjectsForEmail]);

	useEffect(() => {
		if (!isAuthenticated || !user?.email) {
			setProjects([]);
			setActiveProject(null);
			return;
		}

		let cancelled = false;
		loadProjectsForEmail(user.email, () => cancelled);

		return () => {
			cancelled = true;
		};
	}, [isAuthenticated, user?.email, loadProjectsForEmail]);

	return (
		<ActiveProjectContext.Provider
			value={{
				activeProject,
				projects,
				setActiveProject,
				selectProjectById,
				isLoadingProjects,
				refreshProjects,
			}}
		>
			{children}
		</ActiveProjectContext.Provider>
	);
};

export const useActiveProject = () => {
	// This shared state keeps the selected project available across all feature pages.
	const context = useContext(ActiveProjectContext);
	if (!context) throw new Error("Missing Provider");
	return context;
};
