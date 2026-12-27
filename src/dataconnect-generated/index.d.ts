import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export enum AuditAction {
  ROLE_CHANGED = "ROLE_CHANGED",
  PROJECT_DELETED = "PROJECT_DELETED",
  REPORT_DELETED = "REPORT_DELETED",
  UPDATE_DELETED = "UPDATE_DELETED",
  TOOL_SAVED = "TOOL_SAVED",
  TOOL_DELETED = "TOOL_DELETED",
};

export enum BuildType {
  ALERT = "ALERT",
  SYSTEM = "SYSTEM",
};

export enum ClientType {
  INTERNAL = "INTERNAL",
  EXTERNAL = "EXTERNAL",
};

export enum PracticeArea {
  BSAS = "BSAS",
  CCA = "CCA",
  CMB = "CMB",
  PM = "PM",
  SP = "SP",
  MEQI = "MEQI",
};

export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
};

export enum ProjectStatus {
  IDEA = "IDEA",
  PLANNING = "PLANNING",
  IN_PROGRESS = "IN_PROGRESS",
  TESTING = "TESTING",
  DEPLOYED = "DEPLOYED",
  PAUSED = "PAUSED",
  ARCHIVED = "ARCHIVED",
};

export enum ReportKind {
  BUG = "BUG",
  FEATURE = "FEATURE",
};

export enum ReportStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  WONT_FIX = "WONT_FIX",
};

export enum ToolCategory {
  MODEL = "MODEL",
  PLATFORM = "PLATFORM",
  LIBRARY = "LIBRARY",
  SERVICE = "SERVICE",
  OTHER = "OTHER",
};

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
};



export interface AddIterationData {
  iteration_insert: Iteration_Key;
}

export interface AddIterationVariables {
  projectId: UUIDString;
  version: string;
  title: string;
  notes?: string | null;
  releasedOn?: DateString | null;
}

export interface AddProjectUpdateData {
  projectUpdate_insert: ProjectUpdate_Key;
}

export interface AddProjectUpdateVariables {
  projectId: UUIDString;
  body: string;
}

export interface AdminDeleteProjectData {
  project_delete?: Project_Key | null;
  auditLog_insert: AuditLog_Key;
}

export interface AdminDeleteProjectUpdateData {
  projectUpdate_delete?: ProjectUpdate_Key | null;
  auditLog_insert: AuditLog_Key;
}

export interface AdminDeleteProjectUpdateVariables {
  id: UUIDString;
  note?: string | null;
}

export interface AdminDeleteProjectVariables {
  id: UUIDString;
  note?: string | null;
}

export interface AdminDeleteReportData {
  report_delete?: Report_Key | null;
  auditLog_insert: AuditLog_Key;
}

export interface AdminDeleteReportVariables {
  id: UUIDString;
  note?: string | null;
}

export interface AdminDeleteToolData {
  tool_delete?: Tool_Key | null;
  auditLog_insert: AuditLog_Key;
}

export interface AdminDeleteToolVariables {
  id: UUIDString;
}

export interface AdminUpsertToolData {
  tool_upsert: Tool_Key;
  auditLog_insert: AuditLog_Key;
}

export interface AdminUpsertToolVariables {
  id?: UUIDString | null;
  name: string;
  vendor?: string | null;
  category?: ToolCategory | null;
}

export interface AuditLog_Key {
  id: UUIDString;
  __typename?: 'AuditLog_Key';
}

export interface BootstrapAdminData {
  user_update?: User_Key | null;
}

export interface BootstrapAdminVariables {
  userId: string;
}

export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectVariables {
  name: string;
  slug: string;
  summary?: string | null;
  description?: string | null;
  status?: ProjectStatus | null;
  type?: BuildType | null;
  clientType?: ClientType | null;
  clientName?: string | null;
  practiceAreas?: PracticeArea[] | null;
  builder?: string | null;
  ownerName?: string | null;
  demoUrl?: string | null;
  impactMetrics?: string[] | null;
  model?: string | null;
  vectorDb?: string | null;
  integrations?: string[] | null;
  documentation?: string | null;
}

export interface CreateReportData {
  report_insert: Report_Key;
}

export interface CreateReportVariables {
  projectId: UUIDString;
  kind: ReportKind;
  title: string;
  description?: string | null;
  priority?: Priority | null;
}

export interface DeleteIterationData {
  iteration_delete?: Iteration_Key | null;
}

export interface DeleteIterationVariables {
  id: UUIDString;
}

export interface DeleteProjectData {
  project_delete?: Project_Key | null;
}

export interface DeleteProjectVariables {
  id: UUIDString;
}

export interface DeleteReportData {
  report_delete?: Report_Key | null;
}

export interface DeleteReportVariables {
  id: UUIDString;
}

export interface DeleteSystemPromptData {
  systemPrompt_delete?: SystemPrompt_Key | null;
}

export interface DeleteSystemPromptVariables {
  id: UUIDString;
}

export interface Document_Key {
  id: UUIDString;
  __typename?: 'Document_Key';
}

export interface GetCurrentUserData {
  user?: {
    id: string;
    email: string;
    displayName?: string | null;
    role: UserRole;
  } & User_Key;
}

export interface GetProjectData {
  project?: {
    id: UUIDString;
    name: string;
    slug: string;
    summary?: string | null;
    description?: string | null;
    status: ProjectStatus;
    type?: BuildType | null;
    clientType: ClientType;
    clientName?: string | null;
    priority: Priority;
    practiceAreas?: PracticeArea[] | null;
    builder?: string | null;
    ownerName?: string | null;
    impactMetrics?: string[] | null;
    model?: string | null;
    vectorDb?: string | null;
    integrations?: string[] | null;
    documentation?: string | null;
    repoUrl?: string | null;
    demoUrl?: string | null;
    startDate?: DateString | null;
    targetDate?: DateString | null;
    completedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    owner?: {
      id: string;
      displayName?: string | null;
    } & User_Key;
    createdBy: {
      id: string;
      displayName?: string | null;
    } & User_Key;
    tools: ({
      notes?: string | null;
      tool: {
        id: UUIDString;
        name: string;
        vendor?: string | null;
        category?: ToolCategory | null;
      } & Tool_Key;
    })[];
    tags: ({
      id: UUIDString;
      name: string;
    } & Tag_Key)[];
    systemPrompts: ({
      id: UUIDString;
      title: string;
      body: string;
    } & SystemPrompt_Key)[];
    iterations: ({
      id: UUIDString;
      version: string;
      title: string;
      notes?: string | null;
      releasedOn?: DateString | null;
    } & Iteration_Key)[];
    milestones: ({
      id: UUIDString;
      title: string;
      dueDate?: DateString | null;
      completedAt?: TimestampString | null;
    } & Milestone_Key)[];
    reports: ({
      id: UUIDString;
      kind: ReportKind;
      title: string;
      status: ReportStatus;
      priority: Priority;
      createdAt: TimestampString;
      reportedBy: {
        displayName?: string | null;
      };
    } & Report_Key)[];
    updates: ({
      id: UUIDString;
      body: string;
      statusFrom?: ProjectStatus | null;
      statusTo?: ProjectStatus | null;
      createdAt: TimestampString;
      author?: {
        displayName?: string | null;
      };
    } & ProjectUpdate_Key)[];
  } & Project_Key;
}

export interface GetProjectVariables {
  id: UUIDString;
}

export interface Iteration_Key {
  id: UUIDString;
  __typename?: 'Iteration_Key';
}

export interface ListAuditLogData {
  auditLogs: ({
    id: UUIDString;
    action: AuditAction;
    targetUserId?: string | null;
    targetId?: UUIDString | null;
    role?: UserRole | null;
    note?: string | null;
    createdAt: TimestampString;
    actor?: {
      id: string;
      displayName?: string | null;
    } & User_Key;
  } & AuditLog_Key)[];
}

export interface ListAuditLogVariables {
  limit?: number | null;
}

export interface ListProjectsData {
  projects: ({
    id: UUIDString;
    name: string;
    slug: string;
    summary?: string | null;
    status: ProjectStatus;
    type?: BuildType | null;
    clientType: ClientType;
    clientName?: string | null;
    priority: Priority;
    practiceAreas?: PracticeArea[] | null;
    builder?: string | null;
    ownerName?: string | null;
    updatedAt: TimestampString;
  } & Project_Key)[];
}

export interface ListReportsData {
  reports: ({
    id: UUIDString;
    kind: ReportKind;
    title: string;
    description?: string | null;
    status: ReportStatus;
    priority: Priority;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    resolvedAt?: TimestampString | null;
    project: {
      id: UUIDString;
      name: string;
    } & Project_Key;
    reportedBy: {
      displayName?: string | null;
    };
    assignee?: {
      displayName?: string | null;
    };
  } & Report_Key)[];
}

export interface ListUsersData {
  users: ({
    id: string;
    email: string;
    displayName?: string | null;
    role: UserRole;
    roleUpdatedAt?: TimestampString | null;
  } & User_Key)[];
}

export interface Milestone_Key {
  id: UUIDString;
  __typename?: 'Milestone_Key';
}

export interface Progress_Key {
  userId: string;
  sectionId: UUIDString;
  __typename?: 'Progress_Key';
}

export interface ProjectMember_Key {
  projectId: UUIDString;
  userId: string;
  __typename?: 'ProjectMember_Key';
}

export interface ProjectTag_Key {
  projectId: UUIDString;
  tagId: UUIDString;
  __typename?: 'ProjectTag_Key';
}

export interface ProjectTool_Key {
  projectId: UUIDString;
  toolId: UUIDString;
  __typename?: 'ProjectTool_Key';
}

export interface ProjectUpdate_Key {
  id: UUIDString;
  __typename?: 'ProjectUpdate_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Report_Key {
  id: UUIDString;
  __typename?: 'Report_Key';
}

export interface Section_Key {
  id: UUIDString;
  __typename?: 'Section_Key';
}

export interface SetUserRoleData {
  user_update?: User_Key | null;
  auditLog_insert: AuditLog_Key;
}

export interface SetUserRoleVariables {
  userId: string;
  role: UserRole;
  note?: string | null;
}

export interface SystemPrompt_Key {
  id: UUIDString;
  __typename?: 'SystemPrompt_Key';
}

export interface Tag_Key {
  id: UUIDString;
  __typename?: 'Tag_Key';
}

export interface Tool_Key {
  id: UUIDString;
  __typename?: 'Tool_Key';
}

export interface UpdateProjectData {
  project_update?: Project_Key | null;
}

export interface UpdateProjectVariables {
  id: UUIDString;
  name?: string | null;
  summary?: string | null;
  description?: string | null;
  status?: ProjectStatus | null;
  type?: BuildType | null;
  clientType?: ClientType | null;
  clientName?: string | null;
  priority?: Priority | null;
  practiceAreas?: PracticeArea[] | null;
  builder?: string | null;
  ownerName?: string | null;
  repoUrl?: string | null;
  demoUrl?: string | null;
  startDate?: DateString | null;
  targetDate?: DateString | null;
  impactMetrics?: string[] | null;
  model?: string | null;
  vectorDb?: string | null;
  integrations?: string[] | null;
  documentation?: string | null;
}

export interface UpdateReportData {
  report_update?: Report_Key | null;
}

export interface UpdateReportVariables {
  id: UUIDString;
  status?: ReportStatus | null;
  priority?: Priority | null;
  assigneeId?: string | null;
  resolvedAt?: TimestampString | null;
}

export interface UpsertSystemPromptData {
  systemPrompt_upsert: SystemPrompt_Key;
}

export interface UpsertSystemPromptVariables {
  id?: UUIDString | null;
  projectId: UUIDString;
  title: string;
  body: string;
  position?: number | null;
}

export interface UpsertUserData {
  user_upsert: User_Key;
}

export interface UpsertUserVariables {
  displayName?: string | null;
}

export interface User_Key {
  id: string;
  __typename?: 'User_Key';
}

interface UpsertUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
  operationName: string;
}
export const upsertUserRef: UpsertUserRef;

export function upsertUser(vars?: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;
export function upsertUser(dc: DataConnect, vars?: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface UpdateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  operationName: string;
}
export const updateProjectRef: UpdateProjectRef;

export function updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;
export function updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface AddProjectUpdateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddProjectUpdateVariables): MutationRef<AddProjectUpdateData, AddProjectUpdateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddProjectUpdateVariables): MutationRef<AddProjectUpdateData, AddProjectUpdateVariables>;
  operationName: string;
}
export const addProjectUpdateRef: AddProjectUpdateRef;

export function addProjectUpdate(vars: AddProjectUpdateVariables): MutationPromise<AddProjectUpdateData, AddProjectUpdateVariables>;
export function addProjectUpdate(dc: DataConnect, vars: AddProjectUpdateVariables): MutationPromise<AddProjectUpdateData, AddProjectUpdateVariables>;

interface DeleteProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
  operationName: string;
}
export const deleteProjectRef: DeleteProjectRef;

export function deleteProject(vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;
export function deleteProject(dc: DataConnect, vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface CreateReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
  operationName: string;
}
export const createReportRef: CreateReportRef;

export function createReport(vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;
export function createReport(dc: DataConnect, vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;

interface UpdateReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateReportVariables): MutationRef<UpdateReportData, UpdateReportVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateReportVariables): MutationRef<UpdateReportData, UpdateReportVariables>;
  operationName: string;
}
export const updateReportRef: UpdateReportRef;

export function updateReport(vars: UpdateReportVariables): MutationPromise<UpdateReportData, UpdateReportVariables>;
export function updateReport(dc: DataConnect, vars: UpdateReportVariables): MutationPromise<UpdateReportData, UpdateReportVariables>;

interface DeleteReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteReportVariables): MutationRef<DeleteReportData, DeleteReportVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteReportVariables): MutationRef<DeleteReportData, DeleteReportVariables>;
  operationName: string;
}
export const deleteReportRef: DeleteReportRef;

export function deleteReport(vars: DeleteReportVariables): MutationPromise<DeleteReportData, DeleteReportVariables>;
export function deleteReport(dc: DataConnect, vars: DeleteReportVariables): MutationPromise<DeleteReportData, DeleteReportVariables>;

interface UpsertSystemPromptRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertSystemPromptVariables): MutationRef<UpsertSystemPromptData, UpsertSystemPromptVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpsertSystemPromptVariables): MutationRef<UpsertSystemPromptData, UpsertSystemPromptVariables>;
  operationName: string;
}
export const upsertSystemPromptRef: UpsertSystemPromptRef;

export function upsertSystemPrompt(vars: UpsertSystemPromptVariables): MutationPromise<UpsertSystemPromptData, UpsertSystemPromptVariables>;
export function upsertSystemPrompt(dc: DataConnect, vars: UpsertSystemPromptVariables): MutationPromise<UpsertSystemPromptData, UpsertSystemPromptVariables>;

interface DeleteSystemPromptRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSystemPromptVariables): MutationRef<DeleteSystemPromptData, DeleteSystemPromptVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteSystemPromptVariables): MutationRef<DeleteSystemPromptData, DeleteSystemPromptVariables>;
  operationName: string;
}
export const deleteSystemPromptRef: DeleteSystemPromptRef;

export function deleteSystemPrompt(vars: DeleteSystemPromptVariables): MutationPromise<DeleteSystemPromptData, DeleteSystemPromptVariables>;
export function deleteSystemPrompt(dc: DataConnect, vars: DeleteSystemPromptVariables): MutationPromise<DeleteSystemPromptData, DeleteSystemPromptVariables>;

interface AddIterationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddIterationVariables): MutationRef<AddIterationData, AddIterationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddIterationVariables): MutationRef<AddIterationData, AddIterationVariables>;
  operationName: string;
}
export const addIterationRef: AddIterationRef;

export function addIteration(vars: AddIterationVariables): MutationPromise<AddIterationData, AddIterationVariables>;
export function addIteration(dc: DataConnect, vars: AddIterationVariables): MutationPromise<AddIterationData, AddIterationVariables>;

interface DeleteIterationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteIterationVariables): MutationRef<DeleteIterationData, DeleteIterationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteIterationVariables): MutationRef<DeleteIterationData, DeleteIterationVariables>;
  operationName: string;
}
export const deleteIterationRef: DeleteIterationRef;

export function deleteIteration(vars: DeleteIterationVariables): MutationPromise<DeleteIterationData, DeleteIterationVariables>;
export function deleteIteration(dc: DataConnect, vars: DeleteIterationVariables): MutationPromise<DeleteIterationData, DeleteIterationVariables>;

interface SetUserRoleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SetUserRoleVariables): MutationRef<SetUserRoleData, SetUserRoleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SetUserRoleVariables): MutationRef<SetUserRoleData, SetUserRoleVariables>;
  operationName: string;
}
export const setUserRoleRef: SetUserRoleRef;

export function setUserRole(vars: SetUserRoleVariables): MutationPromise<SetUserRoleData, SetUserRoleVariables>;
export function setUserRole(dc: DataConnect, vars: SetUserRoleVariables): MutationPromise<SetUserRoleData, SetUserRoleVariables>;

interface AdminDeleteProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteProjectVariables): MutationRef<AdminDeleteProjectData, AdminDeleteProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AdminDeleteProjectVariables): MutationRef<AdminDeleteProjectData, AdminDeleteProjectVariables>;
  operationName: string;
}
export const adminDeleteProjectRef: AdminDeleteProjectRef;

export function adminDeleteProject(vars: AdminDeleteProjectVariables): MutationPromise<AdminDeleteProjectData, AdminDeleteProjectVariables>;
export function adminDeleteProject(dc: DataConnect, vars: AdminDeleteProjectVariables): MutationPromise<AdminDeleteProjectData, AdminDeleteProjectVariables>;

interface AdminDeleteReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteReportVariables): MutationRef<AdminDeleteReportData, AdminDeleteReportVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AdminDeleteReportVariables): MutationRef<AdminDeleteReportData, AdminDeleteReportVariables>;
  operationName: string;
}
export const adminDeleteReportRef: AdminDeleteReportRef;

export function adminDeleteReport(vars: AdminDeleteReportVariables): MutationPromise<AdminDeleteReportData, AdminDeleteReportVariables>;
export function adminDeleteReport(dc: DataConnect, vars: AdminDeleteReportVariables): MutationPromise<AdminDeleteReportData, AdminDeleteReportVariables>;

interface AdminDeleteProjectUpdateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteProjectUpdateVariables): MutationRef<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AdminDeleteProjectUpdateVariables): MutationRef<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;
  operationName: string;
}
export const adminDeleteProjectUpdateRef: AdminDeleteProjectUpdateRef;

export function adminDeleteProjectUpdate(vars: AdminDeleteProjectUpdateVariables): MutationPromise<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;
export function adminDeleteProjectUpdate(dc: DataConnect, vars: AdminDeleteProjectUpdateVariables): MutationPromise<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;

interface AdminUpsertToolRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminUpsertToolVariables): MutationRef<AdminUpsertToolData, AdminUpsertToolVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AdminUpsertToolVariables): MutationRef<AdminUpsertToolData, AdminUpsertToolVariables>;
  operationName: string;
}
export const adminUpsertToolRef: AdminUpsertToolRef;

export function adminUpsertTool(vars: AdminUpsertToolVariables): MutationPromise<AdminUpsertToolData, AdminUpsertToolVariables>;
export function adminUpsertTool(dc: DataConnect, vars: AdminUpsertToolVariables): MutationPromise<AdminUpsertToolData, AdminUpsertToolVariables>;

interface AdminDeleteToolRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteToolVariables): MutationRef<AdminDeleteToolData, AdminDeleteToolVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AdminDeleteToolVariables): MutationRef<AdminDeleteToolData, AdminDeleteToolVariables>;
  operationName: string;
}
export const adminDeleteToolRef: AdminDeleteToolRef;

export function adminDeleteTool(vars: AdminDeleteToolVariables): MutationPromise<AdminDeleteToolData, AdminDeleteToolVariables>;
export function adminDeleteTool(dc: DataConnect, vars: AdminDeleteToolVariables): MutationPromise<AdminDeleteToolData, AdminDeleteToolVariables>;

interface BootstrapAdminRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: BootstrapAdminVariables): MutationRef<BootstrapAdminData, BootstrapAdminVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: BootstrapAdminVariables): MutationRef<BootstrapAdminData, BootstrapAdminVariables>;
  operationName: string;
}
export const bootstrapAdminRef: BootstrapAdminRef;

export function bootstrapAdmin(vars: BootstrapAdminVariables): MutationPromise<BootstrapAdminData, BootstrapAdminVariables>;
export function bootstrapAdmin(dc: DataConnect, vars: BootstrapAdminVariables): MutationPromise<BootstrapAdminData, BootstrapAdminVariables>;

interface ListProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProjectsData, undefined>;
  operationName: string;
}
export const listProjectsRef: ListProjectsRef;

export function listProjects(options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;
export function listProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface GetProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
  operationName: string;
}
export const getProjectRef: GetProjectRef;

export function getProject(vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;
export function getProject(dc: DataConnect, vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetCurrentUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
  operationName: string;
}
export const getCurrentUserRef: GetCurrentUserRef;

export function getCurrentUser(options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;
export function getCurrentUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface ListReportsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListReportsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListReportsData, undefined>;
  operationName: string;
}
export const listReportsRef: ListReportsRef;

export function listReports(options?: ExecuteQueryOptions): QueryPromise<ListReportsData, undefined>;
export function listReports(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListReportsData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListAuditLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: ListAuditLogVariables): QueryRef<ListAuditLogData, ListAuditLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: ListAuditLogVariables): QueryRef<ListAuditLogData, ListAuditLogVariables>;
  operationName: string;
}
export const listAuditLogRef: ListAuditLogRef;

export function listAuditLog(vars?: ListAuditLogVariables, options?: ExecuteQueryOptions): QueryPromise<ListAuditLogData, ListAuditLogVariables>;
export function listAuditLog(dc: DataConnect, vars?: ListAuditLogVariables, options?: ExecuteQueryOptions): QueryPromise<ListAuditLogData, ListAuditLogVariables>;

