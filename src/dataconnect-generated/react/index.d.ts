import { UpsertUserData, UpsertUserVariables, CreateProjectData, CreateProjectVariables, UpdateProjectData, UpdateProjectVariables, AddProjectUpdateData, AddProjectUpdateVariables, DeleteProjectData, DeleteProjectVariables, CreateReportData, CreateReportVariables, UpdateReportData, UpdateReportVariables, DeleteReportData, DeleteReportVariables, UpsertSystemPromptData, UpsertSystemPromptVariables, DeleteSystemPromptData, DeleteSystemPromptVariables, AddIterationData, AddIterationVariables, DeleteIterationData, DeleteIterationVariables, SetUserRoleData, SetUserRoleVariables, AdminDeleteProjectData, AdminDeleteProjectVariables, AdminDeleteReportData, AdminDeleteReportVariables, AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables, AdminUpsertToolData, AdminUpsertToolVariables, AdminDeleteToolData, AdminDeleteToolVariables, BootstrapAdminData, BootstrapAdminVariables, ListProjectsData, GetProjectData, GetProjectVariables, GetCurrentUserData, ListReportsData, ListUsersData, ListAuditLogData, ListAuditLogVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useUpsertUser(options?: useDataConnectMutationOptions<UpsertUserData, FirebaseError, UpsertUserVariables | void>): UseDataConnectMutationResult<UpsertUserData, UpsertUserVariables>;
export function useUpsertUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertUserData, FirebaseError, UpsertUserVariables | void>): UseDataConnectMutationResult<UpsertUserData, UpsertUserVariables>;

export function useCreateProject(options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;
export function useCreateProject(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;

export function useUpdateProject(options?: useDataConnectMutationOptions<UpdateProjectData, FirebaseError, UpdateProjectVariables>): UseDataConnectMutationResult<UpdateProjectData, UpdateProjectVariables>;
export function useUpdateProject(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateProjectData, FirebaseError, UpdateProjectVariables>): UseDataConnectMutationResult<UpdateProjectData, UpdateProjectVariables>;

export function useAddProjectUpdate(options?: useDataConnectMutationOptions<AddProjectUpdateData, FirebaseError, AddProjectUpdateVariables>): UseDataConnectMutationResult<AddProjectUpdateData, AddProjectUpdateVariables>;
export function useAddProjectUpdate(dc: DataConnect, options?: useDataConnectMutationOptions<AddProjectUpdateData, FirebaseError, AddProjectUpdateVariables>): UseDataConnectMutationResult<AddProjectUpdateData, AddProjectUpdateVariables>;

export function useDeleteProject(options?: useDataConnectMutationOptions<DeleteProjectData, FirebaseError, DeleteProjectVariables>): UseDataConnectMutationResult<DeleteProjectData, DeleteProjectVariables>;
export function useDeleteProject(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteProjectData, FirebaseError, DeleteProjectVariables>): UseDataConnectMutationResult<DeleteProjectData, DeleteProjectVariables>;

export function useCreateReport(options?: useDataConnectMutationOptions<CreateReportData, FirebaseError, CreateReportVariables>): UseDataConnectMutationResult<CreateReportData, CreateReportVariables>;
export function useCreateReport(dc: DataConnect, options?: useDataConnectMutationOptions<CreateReportData, FirebaseError, CreateReportVariables>): UseDataConnectMutationResult<CreateReportData, CreateReportVariables>;

export function useUpdateReport(options?: useDataConnectMutationOptions<UpdateReportData, FirebaseError, UpdateReportVariables>): UseDataConnectMutationResult<UpdateReportData, UpdateReportVariables>;
export function useUpdateReport(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateReportData, FirebaseError, UpdateReportVariables>): UseDataConnectMutationResult<UpdateReportData, UpdateReportVariables>;

export function useDeleteReport(options?: useDataConnectMutationOptions<DeleteReportData, FirebaseError, DeleteReportVariables>): UseDataConnectMutationResult<DeleteReportData, DeleteReportVariables>;
export function useDeleteReport(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteReportData, FirebaseError, DeleteReportVariables>): UseDataConnectMutationResult<DeleteReportData, DeleteReportVariables>;

export function useUpsertSystemPrompt(options?: useDataConnectMutationOptions<UpsertSystemPromptData, FirebaseError, UpsertSystemPromptVariables>): UseDataConnectMutationResult<UpsertSystemPromptData, UpsertSystemPromptVariables>;
export function useUpsertSystemPrompt(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertSystemPromptData, FirebaseError, UpsertSystemPromptVariables>): UseDataConnectMutationResult<UpsertSystemPromptData, UpsertSystemPromptVariables>;

export function useDeleteSystemPrompt(options?: useDataConnectMutationOptions<DeleteSystemPromptData, FirebaseError, DeleteSystemPromptVariables>): UseDataConnectMutationResult<DeleteSystemPromptData, DeleteSystemPromptVariables>;
export function useDeleteSystemPrompt(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteSystemPromptData, FirebaseError, DeleteSystemPromptVariables>): UseDataConnectMutationResult<DeleteSystemPromptData, DeleteSystemPromptVariables>;

export function useAddIteration(options?: useDataConnectMutationOptions<AddIterationData, FirebaseError, AddIterationVariables>): UseDataConnectMutationResult<AddIterationData, AddIterationVariables>;
export function useAddIteration(dc: DataConnect, options?: useDataConnectMutationOptions<AddIterationData, FirebaseError, AddIterationVariables>): UseDataConnectMutationResult<AddIterationData, AddIterationVariables>;

export function useDeleteIteration(options?: useDataConnectMutationOptions<DeleteIterationData, FirebaseError, DeleteIterationVariables>): UseDataConnectMutationResult<DeleteIterationData, DeleteIterationVariables>;
export function useDeleteIteration(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteIterationData, FirebaseError, DeleteIterationVariables>): UseDataConnectMutationResult<DeleteIterationData, DeleteIterationVariables>;

export function useSetUserRole(options?: useDataConnectMutationOptions<SetUserRoleData, FirebaseError, SetUserRoleVariables>): UseDataConnectMutationResult<SetUserRoleData, SetUserRoleVariables>;
export function useSetUserRole(dc: DataConnect, options?: useDataConnectMutationOptions<SetUserRoleData, FirebaseError, SetUserRoleVariables>): UseDataConnectMutationResult<SetUserRoleData, SetUserRoleVariables>;

export function useAdminDeleteProject(options?: useDataConnectMutationOptions<AdminDeleteProjectData, FirebaseError, AdminDeleteProjectVariables>): UseDataConnectMutationResult<AdminDeleteProjectData, AdminDeleteProjectVariables>;
export function useAdminDeleteProject(dc: DataConnect, options?: useDataConnectMutationOptions<AdminDeleteProjectData, FirebaseError, AdminDeleteProjectVariables>): UseDataConnectMutationResult<AdminDeleteProjectData, AdminDeleteProjectVariables>;

export function useAdminDeleteReport(options?: useDataConnectMutationOptions<AdminDeleteReportData, FirebaseError, AdminDeleteReportVariables>): UseDataConnectMutationResult<AdminDeleteReportData, AdminDeleteReportVariables>;
export function useAdminDeleteReport(dc: DataConnect, options?: useDataConnectMutationOptions<AdminDeleteReportData, FirebaseError, AdminDeleteReportVariables>): UseDataConnectMutationResult<AdminDeleteReportData, AdminDeleteReportVariables>;

export function useAdminDeleteProjectUpdate(options?: useDataConnectMutationOptions<AdminDeleteProjectUpdateData, FirebaseError, AdminDeleteProjectUpdateVariables>): UseDataConnectMutationResult<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;
export function useAdminDeleteProjectUpdate(dc: DataConnect, options?: useDataConnectMutationOptions<AdminDeleteProjectUpdateData, FirebaseError, AdminDeleteProjectUpdateVariables>): UseDataConnectMutationResult<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;

export function useAdminUpsertTool(options?: useDataConnectMutationOptions<AdminUpsertToolData, FirebaseError, AdminUpsertToolVariables>): UseDataConnectMutationResult<AdminUpsertToolData, AdminUpsertToolVariables>;
export function useAdminUpsertTool(dc: DataConnect, options?: useDataConnectMutationOptions<AdminUpsertToolData, FirebaseError, AdminUpsertToolVariables>): UseDataConnectMutationResult<AdminUpsertToolData, AdminUpsertToolVariables>;

export function useAdminDeleteTool(options?: useDataConnectMutationOptions<AdminDeleteToolData, FirebaseError, AdminDeleteToolVariables>): UseDataConnectMutationResult<AdminDeleteToolData, AdminDeleteToolVariables>;
export function useAdminDeleteTool(dc: DataConnect, options?: useDataConnectMutationOptions<AdminDeleteToolData, FirebaseError, AdminDeleteToolVariables>): UseDataConnectMutationResult<AdminDeleteToolData, AdminDeleteToolVariables>;

export function useBootstrapAdmin(options?: useDataConnectMutationOptions<BootstrapAdminData, FirebaseError, BootstrapAdminVariables>): UseDataConnectMutationResult<BootstrapAdminData, BootstrapAdminVariables>;
export function useBootstrapAdmin(dc: DataConnect, options?: useDataConnectMutationOptions<BootstrapAdminData, FirebaseError, BootstrapAdminVariables>): UseDataConnectMutationResult<BootstrapAdminData, BootstrapAdminVariables>;

export function useListProjects(options?: useDataConnectQueryOptions<ListProjectsData>): UseDataConnectQueryResult<ListProjectsData, undefined>;
export function useListProjects(dc: DataConnect, options?: useDataConnectQueryOptions<ListProjectsData>): UseDataConnectQueryResult<ListProjectsData, undefined>;

export function useGetProject(vars: GetProjectVariables, options?: useDataConnectQueryOptions<GetProjectData>): UseDataConnectQueryResult<GetProjectData, GetProjectVariables>;
export function useGetProject(dc: DataConnect, vars: GetProjectVariables, options?: useDataConnectQueryOptions<GetProjectData>): UseDataConnectQueryResult<GetProjectData, GetProjectVariables>;

export function useGetCurrentUser(options?: useDataConnectQueryOptions<GetCurrentUserData>): UseDataConnectQueryResult<GetCurrentUserData, undefined>;
export function useGetCurrentUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetCurrentUserData>): UseDataConnectQueryResult<GetCurrentUserData, undefined>;

export function useListReports(options?: useDataConnectQueryOptions<ListReportsData>): UseDataConnectQueryResult<ListReportsData, undefined>;
export function useListReports(dc: DataConnect, options?: useDataConnectQueryOptions<ListReportsData>): UseDataConnectQueryResult<ListReportsData, undefined>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;

export function useListAuditLog(vars?: ListAuditLogVariables, options?: useDataConnectQueryOptions<ListAuditLogData>): UseDataConnectQueryResult<ListAuditLogData, ListAuditLogVariables>;
export function useListAuditLog(dc: DataConnect, vars?: ListAuditLogVariables, options?: useDataConnectQueryOptions<ListAuditLogData>): UseDataConnectQueryResult<ListAuditLogData, ListAuditLogVariables>;
