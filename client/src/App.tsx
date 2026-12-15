import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ForgotPassword from "./screens/Auth/ForgotPassword";
import ResetPassword from "./screens/Auth/ResetPassword";
import LoginScreen from "./screens/Auth/LoginScreen";
import Dashboard from "./components/Dashboard";
import CodeActivity from "./components/Projects/CodeActivity";
import AccountSettings2 from "./components/Configuration/AccountSettings2";
import CourseParticipation from "./components/Configuration/CourseParticipation";
import UserAdmin from "./components/Administration/UserAdmin";
import ProjectConfig from "./components/Configuration/ProjectConfig";
import Standups from "./components/Projects/Standups";
import Happiness from "./components/Projects/Happiness";
import ConfirmedEmail from "./screens/Auth/ConfirmedEmail";
import AccountSettings1 from "./components/Configuration/AccountSettings1";
import CourseAdmin from "./components/Administration/CourseAdmin";
import { ActiveProjectProvider } from "./context/ActiveProjectContext";
import { CourseFeature } from "./types/CourseFeature";
import { FeatureGuard } from "./components/common/FeatureGuard";
import Competition from "./components/competition/Competition";
import Leaderboard from "./components/competition/Leaderboard";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/routing/ProtectedRoute";
import { AppLayout } from "./components/layout/AppLayout";

function App() {
	return (
		<BrowserRouter>
			<AuthProvider>
				<ActiveProjectProvider>
					<Routes>
						<Route path="/" element={<Navigate to="/login" />} />
						<Route path="/login" element={<LoginScreen />} />
						<Route path="/forgotPassword" element={<ForgotPassword />} />
						<Route path="/resetPassword" element={<ResetPassword />} />
						<Route path="/confirmedEmail" element={<ConfirmedEmail />} />

						<Route element={<ProtectedRoute />}>
							<Route element={<AppLayout />}>
								<Route path="/dashboard" element={<Dashboard />} />
								{/* Feature routes safe-guarded by FeatureGuard */}
								<Route
									path="/standups"
									element={
										<FeatureGuard
											feature={CourseFeature.STANDUPS}
											fallback={<Navigate to="/dashboard" replace />}
										>
											<Standups />
										</FeatureGuard>
									}
								/>
								<Route
									path="/happiness"
									element={
										<FeatureGuard
											feature={CourseFeature.HAPPINESS_INDEX}
											fallback={<Navigate to="/dashboard" replace />}
										>
											<Happiness />
										</FeatureGuard>
									}
								/>
								<Route
									path="/code-activity"
									element={
										<FeatureGuard
											feature={CourseFeature.CODE_ACTIVITY}
											fallback={<Navigate to="/dashboard" replace />}
										>
											<CodeActivity />
										</FeatureGuard>
									}
								/>
								<Route
									path="/competition"
									element={
										<FeatureGuard
											feature={CourseFeature.COMPETITION}
											fallback={<Navigate to="/dashboard" replace />}
										>
											<Competition />
										</FeatureGuard>
									}
								/>
								<Route
									path="/competition/:competitionId/leaderboard"
									element={
										<FeatureGuard
											feature={CourseFeature.COMPETITION}
											fallback={<Navigate to="/dashboard" replace />}
										>
											<Leaderboard />
										</FeatureGuard>
									}
								/>
								{/* Other authenticated routes */}
								<Route path="/settings" element={<AccountSettings2 />} />
								<Route path="/course-participation" element={<CourseParticipation />} />
								<Route path="/project-config" element={<ProjectConfig />} />
								<Route path="/user-panel" element={<AccountSettings1 />} />

								{/* Admin routes */}
								<Route element={<ProtectedRoute requiredAdmin={true} />}>
									<Route path="/user-admin" element={<UserAdmin />} />
									<Route path="/course-admin" element={<CourseAdmin />} />
								</Route>
							</Route>
						</Route>
					</Routes>
				</ActiveProjectProvider>
			</AuthProvider>
		</BrowserRouter>
	);
}

export default App;
