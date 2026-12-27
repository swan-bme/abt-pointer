# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `builds`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListProjects*](#listprojects)
  - [*GetProject*](#getproject)
  - [*GetCurrentUser*](#getcurrentuser)
  - [*ListReports*](#listreports)
  - [*ListUsers*](#listusers)
  - [*ListAuditLog*](#listauditlog)
- [**Mutations**](#mutations)
  - [*UpsertUser*](#upsertuser)
  - [*CreateProject*](#createproject)
  - [*UpdateProject*](#updateproject)
  - [*AddProjectUpdate*](#addprojectupdate)
  - [*DeleteProject*](#deleteproject)
  - [*CreateReport*](#createreport)
  - [*UpdateReport*](#updatereport)
  - [*DeleteReport*](#deletereport)
  - [*UpsertSystemPrompt*](#upsertsystemprompt)
  - [*DeleteSystemPrompt*](#deletesystemprompt)
  - [*AddIteration*](#additeration)
  - [*DeleteIteration*](#deleteiteration)
  - [*SetUserRole*](#setuserrole)
  - [*AdminDeleteProject*](#admindeleteproject)
  - [*AdminDeleteReport*](#admindeletereport)
  - [*AdminDeleteProjectUpdate*](#admindeleteprojectupdate)
  - [*AdminUpsertTool*](#adminupserttool)
  - [*AdminDeleteTool*](#admindeletetool)
  - [*BootstrapAdmin*](#bootstrapadmin)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `builds`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `builds` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListProjects
You can execute the `ListProjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjects(options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface ListProjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsData, undefined>;
}
export const listProjectsRef: ListProjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface ListProjectsRef {
  ...
  (dc: DataConnect): QueryRef<ListProjectsData, undefined>;
}
export const listProjectsRef: ListProjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectsRef:
```typescript
const name = listProjectsRef.operationName;
console.log(name);
```

### Variables
The `ListProjects` query has no variables.
### Return Type
Recall that executing the `ListProjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListProjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjects } from '@dataconnect/generated';


// Call the `listProjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjects();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjects(dataConnect);

console.log(data.projects);

// Or, you can use the `Promise` API.
listProjects().then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `ListProjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectsRef } from '@dataconnect/generated';


// Call the `listProjectsRef()` function to get a reference to the query.
const ref = listProjectsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## GetProject
You can execute the `GetProject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProject(vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
}
export const getProjectRef: GetProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProject(dc: DataConnect, vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetProjectRef {
  ...
  (dc: DataConnect, vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
}
export const getProjectRef: GetProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProjectRef:
```typescript
const name = getProjectRef.operationName;
console.log(name);
```

### Variables
The `GetProject` query requires an argument of type `GetProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetProject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProject, GetProjectVariables } from '@dataconnect/generated';

// The `GetProject` query requires an argument of type `GetProjectVariables`:
const getProjectVars: GetProjectVariables = {
  id: ..., 
};

// Call the `getProject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProject(getProjectVars);
// Variables can be defined inline as well.
const { data } = await getProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProject(dataConnect, getProjectVars);

console.log(data.project);

// Or, you can use the `Promise` API.
getProject(getProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

### Using `GetProject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProjectRef, GetProjectVariables } from '@dataconnect/generated';

// The `GetProject` query requires an argument of type `GetProjectVariables`:
const getProjectVars: GetProjectVariables = {
  id: ..., 
};

// Call the `getProjectRef()` function to get a reference to the query.
const ref = getProjectRef(getProjectVars);
// Variables can be defined inline as well.
const ref = getProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProjectRef(dataConnect, getProjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.project);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

## GetCurrentUser
You can execute the `GetCurrentUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCurrentUser(options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserRef:
```typescript
const name = getCurrentUserRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUser` query has no variables.
### Return Type
Recall that executing the `GetCurrentUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserData {
  user?: {
    id: string;
    email: string;
    displayName?: string | null;
    role: UserRole;
  } & User_Key;
}
```
### Using `GetCurrentUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUser } from '@dataconnect/generated';


// Call the `getCurrentUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getCurrentUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetCurrentUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserRef } from '@dataconnect/generated';


// Call the `getCurrentUserRef()` function to get a reference to the query.
const ref = getCurrentUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListReports
You can execute the `ListReports` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listReports(options?: ExecuteQueryOptions): QueryPromise<ListReportsData, undefined>;

interface ListReportsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListReportsData, undefined>;
}
export const listReportsRef: ListReportsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listReports(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListReportsData, undefined>;

interface ListReportsRef {
  ...
  (dc: DataConnect): QueryRef<ListReportsData, undefined>;
}
export const listReportsRef: ListReportsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listReportsRef:
```typescript
const name = listReportsRef.operationName;
console.log(name);
```

### Variables
The `ListReports` query has no variables.
### Return Type
Recall that executing the `ListReports` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListReportsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListReports`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listReports } from '@dataconnect/generated';


// Call the `listReports()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listReports();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listReports(dataConnect);

console.log(data.reports);

// Or, you can use the `Promise` API.
listReports().then((response) => {
  const data = response.data;
  console.log(data.reports);
});
```

### Using `ListReports`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listReportsRef } from '@dataconnect/generated';


// Call the `listReportsRef()` function to get a reference to the query.
const ref = listReportsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listReportsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.reports);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.reports);
});
```

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersData {
  users: ({
    id: string;
    email: string;
    displayName?: string | null;
    role: UserRole;
    roleUpdatedAt?: TimestampString | null;
  } & User_Key)[];
}
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## ListAuditLog
You can execute the `ListAuditLog` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAuditLog(vars?: ListAuditLogVariables, options?: ExecuteQueryOptions): QueryPromise<ListAuditLogData, ListAuditLogVariables>;

interface ListAuditLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: ListAuditLogVariables): QueryRef<ListAuditLogData, ListAuditLogVariables>;
}
export const listAuditLogRef: ListAuditLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAuditLog(dc: DataConnect, vars?: ListAuditLogVariables, options?: ExecuteQueryOptions): QueryPromise<ListAuditLogData, ListAuditLogVariables>;

interface ListAuditLogRef {
  ...
  (dc: DataConnect, vars?: ListAuditLogVariables): QueryRef<ListAuditLogData, ListAuditLogVariables>;
}
export const listAuditLogRef: ListAuditLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAuditLogRef:
```typescript
const name = listAuditLogRef.operationName;
console.log(name);
```

### Variables
The `ListAuditLog` query has an optional argument of type `ListAuditLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListAuditLogVariables {
  limit?: number | null;
}
```
### Return Type
Recall that executing the `ListAuditLog` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAuditLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListAuditLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAuditLog, ListAuditLogVariables } from '@dataconnect/generated';

// The `ListAuditLog` query has an optional argument of type `ListAuditLogVariables`:
const listAuditLogVars: ListAuditLogVariables = {
  limit: ..., // optional
};

// Call the `listAuditLog()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAuditLog(listAuditLogVars);
// Variables can be defined inline as well.
const { data } = await listAuditLog({ limit: ..., });
// Since all variables are optional for this query, you can omit the `ListAuditLogVariables` argument.
const { data } = await listAuditLog();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAuditLog(dataConnect, listAuditLogVars);

console.log(data.auditLogs);

// Or, you can use the `Promise` API.
listAuditLog(listAuditLogVars).then((response) => {
  const data = response.data;
  console.log(data.auditLogs);
});
```

### Using `ListAuditLog`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAuditLogRef, ListAuditLogVariables } from '@dataconnect/generated';

// The `ListAuditLog` query has an optional argument of type `ListAuditLogVariables`:
const listAuditLogVars: ListAuditLogVariables = {
  limit: ..., // optional
};

// Call the `listAuditLogRef()` function to get a reference to the query.
const ref = listAuditLogRef(listAuditLogVars);
// Variables can be defined inline as well.
const ref = listAuditLogRef({ limit: ..., });
// Since all variables are optional for this query, you can omit the `ListAuditLogVariables` argument.
const ref = listAuditLogRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAuditLogRef(dataConnect, listAuditLogVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.auditLogs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.auditLogs);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `builds` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## UpsertUser
You can execute the `UpsertUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
upsertUser(vars?: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;

interface UpsertUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
}
export const upsertUserRef: UpsertUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
upsertUser(dc: DataConnect, vars?: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;

interface UpsertUserRef {
  ...
  (dc: DataConnect, vars?: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
}
export const upsertUserRef: UpsertUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the upsertUserRef:
```typescript
const name = upsertUserRef.operationName;
console.log(name);
```

### Variables
The `UpsertUser` mutation has an optional argument of type `UpsertUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpsertUserVariables {
  displayName?: string | null;
}
```
### Return Type
Recall that executing the `UpsertUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpsertUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpsertUserData {
  user_upsert: User_Key;
}
```
### Using `UpsertUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, upsertUser, UpsertUserVariables } from '@dataconnect/generated';

// The `UpsertUser` mutation has an optional argument of type `UpsertUserVariables`:
const upsertUserVars: UpsertUserVariables = {
  displayName: ..., // optional
};

// Call the `upsertUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await upsertUser(upsertUserVars);
// Variables can be defined inline as well.
const { data } = await upsertUser({ displayName: ..., });
// Since all variables are optional for this mutation, you can omit the `UpsertUserVariables` argument.
const { data } = await upsertUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await upsertUser(dataConnect, upsertUserVars);

console.log(data.user_upsert);

// Or, you can use the `Promise` API.
upsertUser(upsertUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_upsert);
});
```

### Using `UpsertUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, upsertUserRef, UpsertUserVariables } from '@dataconnect/generated';

// The `UpsertUser` mutation has an optional argument of type `UpsertUserVariables`:
const upsertUserVars: UpsertUserVariables = {
  displayName: ..., // optional
};

// Call the `upsertUserRef()` function to get a reference to the mutation.
const ref = upsertUserRef(upsertUserVars);
// Variables can be defined inline as well.
const ref = upsertUserRef({ displayName: ..., });
// Since all variables are optional for this mutation, you can omit the `UpsertUserVariables` argument.
const ref = upsertUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = upsertUserRef(dataConnect, upsertUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_upsert);
});
```

## CreateProject
You can execute the `CreateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectRef:
```typescript
const name = createProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateProject` mutation requires an argument of type `CreateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectData {
  project_insert: Project_Key;
}
```
### Using `CreateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProject, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  name: ..., 
  slug: ..., 
  summary: ..., // optional
  description: ..., // optional
  status: ..., // optional
  type: ..., // optional
  clientType: ..., // optional
  clientName: ..., // optional
  practiceAreas: ..., // optional
  builder: ..., // optional
  ownerName: ..., // optional
  demoUrl: ..., // optional
  impactMetrics: ..., // optional
  model: ..., // optional
  vectorDb: ..., // optional
  integrations: ..., // optional
  documentation: ..., // optional
};

// Call the `createProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProject(createProjectVars);
// Variables can be defined inline as well.
const { data } = await createProject({ name: ..., slug: ..., summary: ..., description: ..., status: ..., type: ..., clientType: ..., clientName: ..., practiceAreas: ..., builder: ..., ownerName: ..., demoUrl: ..., impactMetrics: ..., model: ..., vectorDb: ..., integrations: ..., documentation: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProject(dataConnect, createProjectVars);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
createProject(createProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

### Using `CreateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectRef, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  name: ..., 
  slug: ..., 
  summary: ..., // optional
  description: ..., // optional
  status: ..., // optional
  type: ..., // optional
  clientType: ..., // optional
  clientName: ..., // optional
  practiceAreas: ..., // optional
  builder: ..., // optional
  ownerName: ..., // optional
  demoUrl: ..., // optional
  impactMetrics: ..., // optional
  model: ..., // optional
  vectorDb: ..., // optional
  integrations: ..., // optional
  documentation: ..., // optional
};

// Call the `createProjectRef()` function to get a reference to the mutation.
const ref = createProjectRef(createProjectVars);
// Variables can be defined inline as well.
const ref = createProjectRef({ name: ..., slug: ..., summary: ..., description: ..., status: ..., type: ..., clientType: ..., clientName: ..., practiceAreas: ..., builder: ..., ownerName: ..., demoUrl: ..., impactMetrics: ..., model: ..., vectorDb: ..., integrations: ..., documentation: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectRef(dataConnect, createProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

## UpdateProject
You can execute the `UpdateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProjectRef:
```typescript
const name = updateProjectRef.operationName;
console.log(name);
```

### Variables
The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `UpdateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProjectData {
  project_update?: Project_Key | null;
}
```
### Using `UpdateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProject, UpdateProjectVariables } from '@dataconnect/generated';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  name: ..., // optional
  summary: ..., // optional
  description: ..., // optional
  status: ..., // optional
  type: ..., // optional
  clientType: ..., // optional
  clientName: ..., // optional
  priority: ..., // optional
  practiceAreas: ..., // optional
  builder: ..., // optional
  ownerName: ..., // optional
  repoUrl: ..., // optional
  demoUrl: ..., // optional
  startDate: ..., // optional
  targetDate: ..., // optional
  impactMetrics: ..., // optional
  model: ..., // optional
  vectorDb: ..., // optional
  integrations: ..., // optional
  documentation: ..., // optional
};

// Call the `updateProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProject(updateProjectVars);
// Variables can be defined inline as well.
const { data } = await updateProject({ id: ..., name: ..., summary: ..., description: ..., status: ..., type: ..., clientType: ..., clientName: ..., priority: ..., practiceAreas: ..., builder: ..., ownerName: ..., repoUrl: ..., demoUrl: ..., startDate: ..., targetDate: ..., impactMetrics: ..., model: ..., vectorDb: ..., integrations: ..., documentation: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProject(dataConnect, updateProjectVars);

console.log(data.project_update);

// Or, you can use the `Promise` API.
updateProject(updateProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

### Using `UpdateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProjectRef, UpdateProjectVariables } from '@dataconnect/generated';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  name: ..., // optional
  summary: ..., // optional
  description: ..., // optional
  status: ..., // optional
  type: ..., // optional
  clientType: ..., // optional
  clientName: ..., // optional
  priority: ..., // optional
  practiceAreas: ..., // optional
  builder: ..., // optional
  ownerName: ..., // optional
  repoUrl: ..., // optional
  demoUrl: ..., // optional
  startDate: ..., // optional
  targetDate: ..., // optional
  impactMetrics: ..., // optional
  model: ..., // optional
  vectorDb: ..., // optional
  integrations: ..., // optional
  documentation: ..., // optional
};

// Call the `updateProjectRef()` function to get a reference to the mutation.
const ref = updateProjectRef(updateProjectVars);
// Variables can be defined inline as well.
const ref = updateProjectRef({ id: ..., name: ..., summary: ..., description: ..., status: ..., type: ..., clientType: ..., clientName: ..., priority: ..., practiceAreas: ..., builder: ..., ownerName: ..., repoUrl: ..., demoUrl: ..., startDate: ..., targetDate: ..., impactMetrics: ..., model: ..., vectorDb: ..., integrations: ..., documentation: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProjectRef(dataConnect, updateProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

## AddProjectUpdate
You can execute the `AddProjectUpdate` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addProjectUpdate(vars: AddProjectUpdateVariables): MutationPromise<AddProjectUpdateData, AddProjectUpdateVariables>;

interface AddProjectUpdateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddProjectUpdateVariables): MutationRef<AddProjectUpdateData, AddProjectUpdateVariables>;
}
export const addProjectUpdateRef: AddProjectUpdateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addProjectUpdate(dc: DataConnect, vars: AddProjectUpdateVariables): MutationPromise<AddProjectUpdateData, AddProjectUpdateVariables>;

interface AddProjectUpdateRef {
  ...
  (dc: DataConnect, vars: AddProjectUpdateVariables): MutationRef<AddProjectUpdateData, AddProjectUpdateVariables>;
}
export const addProjectUpdateRef: AddProjectUpdateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addProjectUpdateRef:
```typescript
const name = addProjectUpdateRef.operationName;
console.log(name);
```

### Variables
The `AddProjectUpdate` mutation requires an argument of type `AddProjectUpdateVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddProjectUpdateVariables {
  projectId: UUIDString;
  body: string;
}
```
### Return Type
Recall that executing the `AddProjectUpdate` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddProjectUpdateData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddProjectUpdateData {
  projectUpdate_insert: ProjectUpdate_Key;
}
```
### Using `AddProjectUpdate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addProjectUpdate, AddProjectUpdateVariables } from '@dataconnect/generated';

// The `AddProjectUpdate` mutation requires an argument of type `AddProjectUpdateVariables`:
const addProjectUpdateVars: AddProjectUpdateVariables = {
  projectId: ..., 
  body: ..., 
};

// Call the `addProjectUpdate()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addProjectUpdate(addProjectUpdateVars);
// Variables can be defined inline as well.
const { data } = await addProjectUpdate({ projectId: ..., body: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addProjectUpdate(dataConnect, addProjectUpdateVars);

console.log(data.projectUpdate_insert);

// Or, you can use the `Promise` API.
addProjectUpdate(addProjectUpdateVars).then((response) => {
  const data = response.data;
  console.log(data.projectUpdate_insert);
});
```

### Using `AddProjectUpdate`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addProjectUpdateRef, AddProjectUpdateVariables } from '@dataconnect/generated';

// The `AddProjectUpdate` mutation requires an argument of type `AddProjectUpdateVariables`:
const addProjectUpdateVars: AddProjectUpdateVariables = {
  projectId: ..., 
  body: ..., 
};

// Call the `addProjectUpdateRef()` function to get a reference to the mutation.
const ref = addProjectUpdateRef(addProjectUpdateVars);
// Variables can be defined inline as well.
const ref = addProjectUpdateRef({ projectId: ..., body: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addProjectUpdateRef(dataConnect, addProjectUpdateVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectUpdate_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectUpdate_insert);
});
```

## DeleteProject
You can execute the `DeleteProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProject(vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface DeleteProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
}
export const deleteProjectRef: DeleteProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProject(dc: DataConnect, vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface DeleteProjectRef {
  ...
  (dc: DataConnect, vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
}
export const deleteProjectRef: DeleteProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProjectRef:
```typescript
const name = deleteProjectRef.operationName;
console.log(name);
```

### Variables
The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProjectData {
  project_delete?: Project_Key | null;
}
```
### Using `DeleteProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProject, DeleteProjectVariables } from '@dataconnect/generated';

// The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`:
const deleteProjectVars: DeleteProjectVariables = {
  id: ..., 
};

// Call the `deleteProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProject(deleteProjectVars);
// Variables can be defined inline as well.
const { data } = await deleteProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProject(dataConnect, deleteProjectVars);

console.log(data.project_delete);

// Or, you can use the `Promise` API.
deleteProject(deleteProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
});
```

### Using `DeleteProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProjectRef, DeleteProjectVariables } from '@dataconnect/generated';

// The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`:
const deleteProjectVars: DeleteProjectVariables = {
  id: ..., 
};

// Call the `deleteProjectRef()` function to get a reference to the mutation.
const ref = deleteProjectRef(deleteProjectVars);
// Variables can be defined inline as well.
const ref = deleteProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProjectRef(dataConnect, deleteProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
});
```

## CreateReport
You can execute the `CreateReport` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createReport(vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;

interface CreateReportRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
}
export const createReportRef: CreateReportRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createReport(dc: DataConnect, vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;

interface CreateReportRef {
  ...
  (dc: DataConnect, vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
}
export const createReportRef: CreateReportRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createReportRef:
```typescript
const name = createReportRef.operationName;
console.log(name);
```

### Variables
The `CreateReport` mutation requires an argument of type `CreateReportVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateReportVariables {
  projectId: UUIDString;
  kind: ReportKind;
  title: string;
  description?: string | null;
  priority?: Priority | null;
}
```
### Return Type
Recall that executing the `CreateReport` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateReportData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateReportData {
  report_insert: Report_Key;
}
```
### Using `CreateReport`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createReport, CreateReportVariables } from '@dataconnect/generated';

// The `CreateReport` mutation requires an argument of type `CreateReportVariables`:
const createReportVars: CreateReportVariables = {
  projectId: ..., 
  kind: ..., 
  title: ..., 
  description: ..., // optional
  priority: ..., // optional
};

// Call the `createReport()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createReport(createReportVars);
// Variables can be defined inline as well.
const { data } = await createReport({ projectId: ..., kind: ..., title: ..., description: ..., priority: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createReport(dataConnect, createReportVars);

console.log(data.report_insert);

// Or, you can use the `Promise` API.
createReport(createReportVars).then((response) => {
  const data = response.data;
  console.log(data.report_insert);
});
```

### Using `CreateReport`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createReportRef, CreateReportVariables } from '@dataconnect/generated';

// The `CreateReport` mutation requires an argument of type `CreateReportVariables`:
const createReportVars: CreateReportVariables = {
  projectId: ..., 
  kind: ..., 
  title: ..., 
  description: ..., // optional
  priority: ..., // optional
};

// Call the `createReportRef()` function to get a reference to the mutation.
const ref = createReportRef(createReportVars);
// Variables can be defined inline as well.
const ref = createReportRef({ projectId: ..., kind: ..., title: ..., description: ..., priority: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createReportRef(dataConnect, createReportVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_insert);
});
```

## UpdateReport
You can execute the `UpdateReport` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateReport(vars: UpdateReportVariables): MutationPromise<UpdateReportData, UpdateReportVariables>;

interface UpdateReportRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateReportVariables): MutationRef<UpdateReportData, UpdateReportVariables>;
}
export const updateReportRef: UpdateReportRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateReport(dc: DataConnect, vars: UpdateReportVariables): MutationPromise<UpdateReportData, UpdateReportVariables>;

interface UpdateReportRef {
  ...
  (dc: DataConnect, vars: UpdateReportVariables): MutationRef<UpdateReportData, UpdateReportVariables>;
}
export const updateReportRef: UpdateReportRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateReportRef:
```typescript
const name = updateReportRef.operationName;
console.log(name);
```

### Variables
The `UpdateReport` mutation requires an argument of type `UpdateReportVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateReportVariables {
  id: UUIDString;
  status?: ReportStatus | null;
  priority?: Priority | null;
  assigneeId?: string | null;
  resolvedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateReport` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateReportData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateReportData {
  report_update?: Report_Key | null;
}
```
### Using `UpdateReport`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateReport, UpdateReportVariables } from '@dataconnect/generated';

// The `UpdateReport` mutation requires an argument of type `UpdateReportVariables`:
const updateReportVars: UpdateReportVariables = {
  id: ..., 
  status: ..., // optional
  priority: ..., // optional
  assigneeId: ..., // optional
  resolvedAt: ..., // optional
};

// Call the `updateReport()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateReport(updateReportVars);
// Variables can be defined inline as well.
const { data } = await updateReport({ id: ..., status: ..., priority: ..., assigneeId: ..., resolvedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateReport(dataConnect, updateReportVars);

console.log(data.report_update);

// Or, you can use the `Promise` API.
updateReport(updateReportVars).then((response) => {
  const data = response.data;
  console.log(data.report_update);
});
```

### Using `UpdateReport`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateReportRef, UpdateReportVariables } from '@dataconnect/generated';

// The `UpdateReport` mutation requires an argument of type `UpdateReportVariables`:
const updateReportVars: UpdateReportVariables = {
  id: ..., 
  status: ..., // optional
  priority: ..., // optional
  assigneeId: ..., // optional
  resolvedAt: ..., // optional
};

// Call the `updateReportRef()` function to get a reference to the mutation.
const ref = updateReportRef(updateReportVars);
// Variables can be defined inline as well.
const ref = updateReportRef({ id: ..., status: ..., priority: ..., assigneeId: ..., resolvedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateReportRef(dataConnect, updateReportVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_update);
});
```

## DeleteReport
You can execute the `DeleteReport` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteReport(vars: DeleteReportVariables): MutationPromise<DeleteReportData, DeleteReportVariables>;

interface DeleteReportRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteReportVariables): MutationRef<DeleteReportData, DeleteReportVariables>;
}
export const deleteReportRef: DeleteReportRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteReport(dc: DataConnect, vars: DeleteReportVariables): MutationPromise<DeleteReportData, DeleteReportVariables>;

interface DeleteReportRef {
  ...
  (dc: DataConnect, vars: DeleteReportVariables): MutationRef<DeleteReportData, DeleteReportVariables>;
}
export const deleteReportRef: DeleteReportRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteReportRef:
```typescript
const name = deleteReportRef.operationName;
console.log(name);
```

### Variables
The `DeleteReport` mutation requires an argument of type `DeleteReportVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteReportVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteReport` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteReportData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteReportData {
  report_delete?: Report_Key | null;
}
```
### Using `DeleteReport`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteReport, DeleteReportVariables } from '@dataconnect/generated';

// The `DeleteReport` mutation requires an argument of type `DeleteReportVariables`:
const deleteReportVars: DeleteReportVariables = {
  id: ..., 
};

// Call the `deleteReport()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteReport(deleteReportVars);
// Variables can be defined inline as well.
const { data } = await deleteReport({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteReport(dataConnect, deleteReportVars);

console.log(data.report_delete);

// Or, you can use the `Promise` API.
deleteReport(deleteReportVars).then((response) => {
  const data = response.data;
  console.log(data.report_delete);
});
```

### Using `DeleteReport`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteReportRef, DeleteReportVariables } from '@dataconnect/generated';

// The `DeleteReport` mutation requires an argument of type `DeleteReportVariables`:
const deleteReportVars: DeleteReportVariables = {
  id: ..., 
};

// Call the `deleteReportRef()` function to get a reference to the mutation.
const ref = deleteReportRef(deleteReportVars);
// Variables can be defined inline as well.
const ref = deleteReportRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteReportRef(dataConnect, deleteReportVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_delete);
});
```

## UpsertSystemPrompt
You can execute the `UpsertSystemPrompt` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
upsertSystemPrompt(vars: UpsertSystemPromptVariables): MutationPromise<UpsertSystemPromptData, UpsertSystemPromptVariables>;

interface UpsertSystemPromptRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertSystemPromptVariables): MutationRef<UpsertSystemPromptData, UpsertSystemPromptVariables>;
}
export const upsertSystemPromptRef: UpsertSystemPromptRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
upsertSystemPrompt(dc: DataConnect, vars: UpsertSystemPromptVariables): MutationPromise<UpsertSystemPromptData, UpsertSystemPromptVariables>;

interface UpsertSystemPromptRef {
  ...
  (dc: DataConnect, vars: UpsertSystemPromptVariables): MutationRef<UpsertSystemPromptData, UpsertSystemPromptVariables>;
}
export const upsertSystemPromptRef: UpsertSystemPromptRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the upsertSystemPromptRef:
```typescript
const name = upsertSystemPromptRef.operationName;
console.log(name);
```

### Variables
The `UpsertSystemPrompt` mutation requires an argument of type `UpsertSystemPromptVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpsertSystemPromptVariables {
  id?: UUIDString | null;
  projectId: UUIDString;
  title: string;
  body: string;
  position?: number | null;
}
```
### Return Type
Recall that executing the `UpsertSystemPrompt` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpsertSystemPromptData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpsertSystemPromptData {
  systemPrompt_upsert: SystemPrompt_Key;
}
```
### Using `UpsertSystemPrompt`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, upsertSystemPrompt, UpsertSystemPromptVariables } from '@dataconnect/generated';

// The `UpsertSystemPrompt` mutation requires an argument of type `UpsertSystemPromptVariables`:
const upsertSystemPromptVars: UpsertSystemPromptVariables = {
  id: ..., // optional
  projectId: ..., 
  title: ..., 
  body: ..., 
  position: ..., // optional
};

// Call the `upsertSystemPrompt()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await upsertSystemPrompt(upsertSystemPromptVars);
// Variables can be defined inline as well.
const { data } = await upsertSystemPrompt({ id: ..., projectId: ..., title: ..., body: ..., position: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await upsertSystemPrompt(dataConnect, upsertSystemPromptVars);

console.log(data.systemPrompt_upsert);

// Or, you can use the `Promise` API.
upsertSystemPrompt(upsertSystemPromptVars).then((response) => {
  const data = response.data;
  console.log(data.systemPrompt_upsert);
});
```

### Using `UpsertSystemPrompt`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, upsertSystemPromptRef, UpsertSystemPromptVariables } from '@dataconnect/generated';

// The `UpsertSystemPrompt` mutation requires an argument of type `UpsertSystemPromptVariables`:
const upsertSystemPromptVars: UpsertSystemPromptVariables = {
  id: ..., // optional
  projectId: ..., 
  title: ..., 
  body: ..., 
  position: ..., // optional
};

// Call the `upsertSystemPromptRef()` function to get a reference to the mutation.
const ref = upsertSystemPromptRef(upsertSystemPromptVars);
// Variables can be defined inline as well.
const ref = upsertSystemPromptRef({ id: ..., projectId: ..., title: ..., body: ..., position: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = upsertSystemPromptRef(dataConnect, upsertSystemPromptVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.systemPrompt_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.systemPrompt_upsert);
});
```

## DeleteSystemPrompt
You can execute the `DeleteSystemPrompt` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteSystemPrompt(vars: DeleteSystemPromptVariables): MutationPromise<DeleteSystemPromptData, DeleteSystemPromptVariables>;

interface DeleteSystemPromptRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSystemPromptVariables): MutationRef<DeleteSystemPromptData, DeleteSystemPromptVariables>;
}
export const deleteSystemPromptRef: DeleteSystemPromptRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteSystemPrompt(dc: DataConnect, vars: DeleteSystemPromptVariables): MutationPromise<DeleteSystemPromptData, DeleteSystemPromptVariables>;

interface DeleteSystemPromptRef {
  ...
  (dc: DataConnect, vars: DeleteSystemPromptVariables): MutationRef<DeleteSystemPromptData, DeleteSystemPromptVariables>;
}
export const deleteSystemPromptRef: DeleteSystemPromptRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteSystemPromptRef:
```typescript
const name = deleteSystemPromptRef.operationName;
console.log(name);
```

### Variables
The `DeleteSystemPrompt` mutation requires an argument of type `DeleteSystemPromptVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteSystemPromptVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteSystemPrompt` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteSystemPromptData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteSystemPromptData {
  systemPrompt_delete?: SystemPrompt_Key | null;
}
```
### Using `DeleteSystemPrompt`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteSystemPrompt, DeleteSystemPromptVariables } from '@dataconnect/generated';

// The `DeleteSystemPrompt` mutation requires an argument of type `DeleteSystemPromptVariables`:
const deleteSystemPromptVars: DeleteSystemPromptVariables = {
  id: ..., 
};

// Call the `deleteSystemPrompt()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteSystemPrompt(deleteSystemPromptVars);
// Variables can be defined inline as well.
const { data } = await deleteSystemPrompt({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteSystemPrompt(dataConnect, deleteSystemPromptVars);

console.log(data.systemPrompt_delete);

// Or, you can use the `Promise` API.
deleteSystemPrompt(deleteSystemPromptVars).then((response) => {
  const data = response.data;
  console.log(data.systemPrompt_delete);
});
```

### Using `DeleteSystemPrompt`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteSystemPromptRef, DeleteSystemPromptVariables } from '@dataconnect/generated';

// The `DeleteSystemPrompt` mutation requires an argument of type `DeleteSystemPromptVariables`:
const deleteSystemPromptVars: DeleteSystemPromptVariables = {
  id: ..., 
};

// Call the `deleteSystemPromptRef()` function to get a reference to the mutation.
const ref = deleteSystemPromptRef(deleteSystemPromptVars);
// Variables can be defined inline as well.
const ref = deleteSystemPromptRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteSystemPromptRef(dataConnect, deleteSystemPromptVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.systemPrompt_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.systemPrompt_delete);
});
```

## AddIteration
You can execute the `AddIteration` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addIteration(vars: AddIterationVariables): MutationPromise<AddIterationData, AddIterationVariables>;

interface AddIterationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddIterationVariables): MutationRef<AddIterationData, AddIterationVariables>;
}
export const addIterationRef: AddIterationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addIteration(dc: DataConnect, vars: AddIterationVariables): MutationPromise<AddIterationData, AddIterationVariables>;

interface AddIterationRef {
  ...
  (dc: DataConnect, vars: AddIterationVariables): MutationRef<AddIterationData, AddIterationVariables>;
}
export const addIterationRef: AddIterationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addIterationRef:
```typescript
const name = addIterationRef.operationName;
console.log(name);
```

### Variables
The `AddIteration` mutation requires an argument of type `AddIterationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddIterationVariables {
  projectId: UUIDString;
  version: string;
  title: string;
  notes?: string | null;
  releasedOn?: DateString | null;
}
```
### Return Type
Recall that executing the `AddIteration` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddIterationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddIterationData {
  iteration_insert: Iteration_Key;
}
```
### Using `AddIteration`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addIteration, AddIterationVariables } from '@dataconnect/generated';

// The `AddIteration` mutation requires an argument of type `AddIterationVariables`:
const addIterationVars: AddIterationVariables = {
  projectId: ..., 
  version: ..., 
  title: ..., 
  notes: ..., // optional
  releasedOn: ..., // optional
};

// Call the `addIteration()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addIteration(addIterationVars);
// Variables can be defined inline as well.
const { data } = await addIteration({ projectId: ..., version: ..., title: ..., notes: ..., releasedOn: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addIteration(dataConnect, addIterationVars);

console.log(data.iteration_insert);

// Or, you can use the `Promise` API.
addIteration(addIterationVars).then((response) => {
  const data = response.data;
  console.log(data.iteration_insert);
});
```

### Using `AddIteration`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addIterationRef, AddIterationVariables } from '@dataconnect/generated';

// The `AddIteration` mutation requires an argument of type `AddIterationVariables`:
const addIterationVars: AddIterationVariables = {
  projectId: ..., 
  version: ..., 
  title: ..., 
  notes: ..., // optional
  releasedOn: ..., // optional
};

// Call the `addIterationRef()` function to get a reference to the mutation.
const ref = addIterationRef(addIterationVars);
// Variables can be defined inline as well.
const ref = addIterationRef({ projectId: ..., version: ..., title: ..., notes: ..., releasedOn: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addIterationRef(dataConnect, addIterationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.iteration_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.iteration_insert);
});
```

## DeleteIteration
You can execute the `DeleteIteration` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteIteration(vars: DeleteIterationVariables): MutationPromise<DeleteIterationData, DeleteIterationVariables>;

interface DeleteIterationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteIterationVariables): MutationRef<DeleteIterationData, DeleteIterationVariables>;
}
export const deleteIterationRef: DeleteIterationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteIteration(dc: DataConnect, vars: DeleteIterationVariables): MutationPromise<DeleteIterationData, DeleteIterationVariables>;

interface DeleteIterationRef {
  ...
  (dc: DataConnect, vars: DeleteIterationVariables): MutationRef<DeleteIterationData, DeleteIterationVariables>;
}
export const deleteIterationRef: DeleteIterationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteIterationRef:
```typescript
const name = deleteIterationRef.operationName;
console.log(name);
```

### Variables
The `DeleteIteration` mutation requires an argument of type `DeleteIterationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteIterationVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteIteration` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteIterationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteIterationData {
  iteration_delete?: Iteration_Key | null;
}
```
### Using `DeleteIteration`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteIteration, DeleteIterationVariables } from '@dataconnect/generated';

// The `DeleteIteration` mutation requires an argument of type `DeleteIterationVariables`:
const deleteIterationVars: DeleteIterationVariables = {
  id: ..., 
};

// Call the `deleteIteration()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteIteration(deleteIterationVars);
// Variables can be defined inline as well.
const { data } = await deleteIteration({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteIteration(dataConnect, deleteIterationVars);

console.log(data.iteration_delete);

// Or, you can use the `Promise` API.
deleteIteration(deleteIterationVars).then((response) => {
  const data = response.data;
  console.log(data.iteration_delete);
});
```

### Using `DeleteIteration`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteIterationRef, DeleteIterationVariables } from '@dataconnect/generated';

// The `DeleteIteration` mutation requires an argument of type `DeleteIterationVariables`:
const deleteIterationVars: DeleteIterationVariables = {
  id: ..., 
};

// Call the `deleteIterationRef()` function to get a reference to the mutation.
const ref = deleteIterationRef(deleteIterationVars);
// Variables can be defined inline as well.
const ref = deleteIterationRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteIterationRef(dataConnect, deleteIterationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.iteration_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.iteration_delete);
});
```

## SetUserRole
You can execute the `SetUserRole` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
setUserRole(vars: SetUserRoleVariables): MutationPromise<SetUserRoleData, SetUserRoleVariables>;

interface SetUserRoleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SetUserRoleVariables): MutationRef<SetUserRoleData, SetUserRoleVariables>;
}
export const setUserRoleRef: SetUserRoleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
setUserRole(dc: DataConnect, vars: SetUserRoleVariables): MutationPromise<SetUserRoleData, SetUserRoleVariables>;

interface SetUserRoleRef {
  ...
  (dc: DataConnect, vars: SetUserRoleVariables): MutationRef<SetUserRoleData, SetUserRoleVariables>;
}
export const setUserRoleRef: SetUserRoleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the setUserRoleRef:
```typescript
const name = setUserRoleRef.operationName;
console.log(name);
```

### Variables
The `SetUserRole` mutation requires an argument of type `SetUserRoleVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SetUserRoleVariables {
  userId: string;
  role: UserRole;
  note?: string | null;
}
```
### Return Type
Recall that executing the `SetUserRole` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SetUserRoleData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SetUserRoleData {
  user_update?: User_Key | null;
  auditLog_insert: AuditLog_Key;
}
```
### Using `SetUserRole`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, setUserRole, SetUserRoleVariables } from '@dataconnect/generated';

// The `SetUserRole` mutation requires an argument of type `SetUserRoleVariables`:
const setUserRoleVars: SetUserRoleVariables = {
  userId: ..., 
  role: ..., 
  note: ..., // optional
};

// Call the `setUserRole()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await setUserRole(setUserRoleVars);
// Variables can be defined inline as well.
const { data } = await setUserRole({ userId: ..., role: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await setUserRole(dataConnect, setUserRoleVars);

console.log(data.user_update);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
setUserRole(setUserRoleVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
  console.log(data.auditLog_insert);
});
```

### Using `SetUserRole`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, setUserRoleRef, SetUserRoleVariables } from '@dataconnect/generated';

// The `SetUserRole` mutation requires an argument of type `SetUserRoleVariables`:
const setUserRoleVars: SetUserRoleVariables = {
  userId: ..., 
  role: ..., 
  note: ..., // optional
};

// Call the `setUserRoleRef()` function to get a reference to the mutation.
const ref = setUserRoleRef(setUserRoleVars);
// Variables can be defined inline as well.
const ref = setUserRoleRef({ userId: ..., role: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = setUserRoleRef(dataConnect, setUserRoleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
  console.log(data.auditLog_insert);
});
```

## AdminDeleteProject
You can execute the `AdminDeleteProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
adminDeleteProject(vars: AdminDeleteProjectVariables): MutationPromise<AdminDeleteProjectData, AdminDeleteProjectVariables>;

interface AdminDeleteProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteProjectVariables): MutationRef<AdminDeleteProjectData, AdminDeleteProjectVariables>;
}
export const adminDeleteProjectRef: AdminDeleteProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
adminDeleteProject(dc: DataConnect, vars: AdminDeleteProjectVariables): MutationPromise<AdminDeleteProjectData, AdminDeleteProjectVariables>;

interface AdminDeleteProjectRef {
  ...
  (dc: DataConnect, vars: AdminDeleteProjectVariables): MutationRef<AdminDeleteProjectData, AdminDeleteProjectVariables>;
}
export const adminDeleteProjectRef: AdminDeleteProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminDeleteProjectRef:
```typescript
const name = adminDeleteProjectRef.operationName;
console.log(name);
```

### Variables
The `AdminDeleteProject` mutation requires an argument of type `AdminDeleteProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AdminDeleteProjectVariables {
  id: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that executing the `AdminDeleteProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminDeleteProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AdminDeleteProjectData {
  project_delete?: Project_Key | null;
  auditLog_insert: AuditLog_Key;
}
```
### Using `AdminDeleteProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminDeleteProject, AdminDeleteProjectVariables } from '@dataconnect/generated';

// The `AdminDeleteProject` mutation requires an argument of type `AdminDeleteProjectVariables`:
const adminDeleteProjectVars: AdminDeleteProjectVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `adminDeleteProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminDeleteProject(adminDeleteProjectVars);
// Variables can be defined inline as well.
const { data } = await adminDeleteProject({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminDeleteProject(dataConnect, adminDeleteProjectVars);

console.log(data.project_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
adminDeleteProject(adminDeleteProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
  console.log(data.auditLog_insert);
});
```

### Using `AdminDeleteProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, adminDeleteProjectRef, AdminDeleteProjectVariables } from '@dataconnect/generated';

// The `AdminDeleteProject` mutation requires an argument of type `AdminDeleteProjectVariables`:
const adminDeleteProjectVars: AdminDeleteProjectVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `adminDeleteProjectRef()` function to get a reference to the mutation.
const ref = adminDeleteProjectRef(adminDeleteProjectVars);
// Variables can be defined inline as well.
const ref = adminDeleteProjectRef({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminDeleteProjectRef(dataConnect, adminDeleteProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
  console.log(data.auditLog_insert);
});
```

## AdminDeleteReport
You can execute the `AdminDeleteReport` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
adminDeleteReport(vars: AdminDeleteReportVariables): MutationPromise<AdminDeleteReportData, AdminDeleteReportVariables>;

interface AdminDeleteReportRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteReportVariables): MutationRef<AdminDeleteReportData, AdminDeleteReportVariables>;
}
export const adminDeleteReportRef: AdminDeleteReportRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
adminDeleteReport(dc: DataConnect, vars: AdminDeleteReportVariables): MutationPromise<AdminDeleteReportData, AdminDeleteReportVariables>;

interface AdminDeleteReportRef {
  ...
  (dc: DataConnect, vars: AdminDeleteReportVariables): MutationRef<AdminDeleteReportData, AdminDeleteReportVariables>;
}
export const adminDeleteReportRef: AdminDeleteReportRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminDeleteReportRef:
```typescript
const name = adminDeleteReportRef.operationName;
console.log(name);
```

### Variables
The `AdminDeleteReport` mutation requires an argument of type `AdminDeleteReportVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AdminDeleteReportVariables {
  id: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that executing the `AdminDeleteReport` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminDeleteReportData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AdminDeleteReportData {
  report_delete?: Report_Key | null;
  auditLog_insert: AuditLog_Key;
}
```
### Using `AdminDeleteReport`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminDeleteReport, AdminDeleteReportVariables } from '@dataconnect/generated';

// The `AdminDeleteReport` mutation requires an argument of type `AdminDeleteReportVariables`:
const adminDeleteReportVars: AdminDeleteReportVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `adminDeleteReport()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminDeleteReport(adminDeleteReportVars);
// Variables can be defined inline as well.
const { data } = await adminDeleteReport({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminDeleteReport(dataConnect, adminDeleteReportVars);

console.log(data.report_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
adminDeleteReport(adminDeleteReportVars).then((response) => {
  const data = response.data;
  console.log(data.report_delete);
  console.log(data.auditLog_insert);
});
```

### Using `AdminDeleteReport`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, adminDeleteReportRef, AdminDeleteReportVariables } from '@dataconnect/generated';

// The `AdminDeleteReport` mutation requires an argument of type `AdminDeleteReportVariables`:
const adminDeleteReportVars: AdminDeleteReportVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `adminDeleteReportRef()` function to get a reference to the mutation.
const ref = adminDeleteReportRef(adminDeleteReportVars);
// Variables can be defined inline as well.
const ref = adminDeleteReportRef({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminDeleteReportRef(dataConnect, adminDeleteReportVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.report_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.report_delete);
  console.log(data.auditLog_insert);
});
```

## AdminDeleteProjectUpdate
You can execute the `AdminDeleteProjectUpdate` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
adminDeleteProjectUpdate(vars: AdminDeleteProjectUpdateVariables): MutationPromise<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;

interface AdminDeleteProjectUpdateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteProjectUpdateVariables): MutationRef<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;
}
export const adminDeleteProjectUpdateRef: AdminDeleteProjectUpdateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
adminDeleteProjectUpdate(dc: DataConnect, vars: AdminDeleteProjectUpdateVariables): MutationPromise<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;

interface AdminDeleteProjectUpdateRef {
  ...
  (dc: DataConnect, vars: AdminDeleteProjectUpdateVariables): MutationRef<AdminDeleteProjectUpdateData, AdminDeleteProjectUpdateVariables>;
}
export const adminDeleteProjectUpdateRef: AdminDeleteProjectUpdateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminDeleteProjectUpdateRef:
```typescript
const name = adminDeleteProjectUpdateRef.operationName;
console.log(name);
```

### Variables
The `AdminDeleteProjectUpdate` mutation requires an argument of type `AdminDeleteProjectUpdateVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AdminDeleteProjectUpdateVariables {
  id: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that executing the `AdminDeleteProjectUpdate` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminDeleteProjectUpdateData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AdminDeleteProjectUpdateData {
  projectUpdate_delete?: ProjectUpdate_Key | null;
  auditLog_insert: AuditLog_Key;
}
```
### Using `AdminDeleteProjectUpdate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminDeleteProjectUpdate, AdminDeleteProjectUpdateVariables } from '@dataconnect/generated';

// The `AdminDeleteProjectUpdate` mutation requires an argument of type `AdminDeleteProjectUpdateVariables`:
const adminDeleteProjectUpdateVars: AdminDeleteProjectUpdateVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `adminDeleteProjectUpdate()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminDeleteProjectUpdate(adminDeleteProjectUpdateVars);
// Variables can be defined inline as well.
const { data } = await adminDeleteProjectUpdate({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminDeleteProjectUpdate(dataConnect, adminDeleteProjectUpdateVars);

console.log(data.projectUpdate_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
adminDeleteProjectUpdate(adminDeleteProjectUpdateVars).then((response) => {
  const data = response.data;
  console.log(data.projectUpdate_delete);
  console.log(data.auditLog_insert);
});
```

### Using `AdminDeleteProjectUpdate`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, adminDeleteProjectUpdateRef, AdminDeleteProjectUpdateVariables } from '@dataconnect/generated';

// The `AdminDeleteProjectUpdate` mutation requires an argument of type `AdminDeleteProjectUpdateVariables`:
const adminDeleteProjectUpdateVars: AdminDeleteProjectUpdateVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `adminDeleteProjectUpdateRef()` function to get a reference to the mutation.
const ref = adminDeleteProjectUpdateRef(adminDeleteProjectUpdateVars);
// Variables can be defined inline as well.
const ref = adminDeleteProjectUpdateRef({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminDeleteProjectUpdateRef(dataConnect, adminDeleteProjectUpdateVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectUpdate_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectUpdate_delete);
  console.log(data.auditLog_insert);
});
```

## AdminUpsertTool
You can execute the `AdminUpsertTool` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
adminUpsertTool(vars: AdminUpsertToolVariables): MutationPromise<AdminUpsertToolData, AdminUpsertToolVariables>;

interface AdminUpsertToolRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminUpsertToolVariables): MutationRef<AdminUpsertToolData, AdminUpsertToolVariables>;
}
export const adminUpsertToolRef: AdminUpsertToolRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
adminUpsertTool(dc: DataConnect, vars: AdminUpsertToolVariables): MutationPromise<AdminUpsertToolData, AdminUpsertToolVariables>;

interface AdminUpsertToolRef {
  ...
  (dc: DataConnect, vars: AdminUpsertToolVariables): MutationRef<AdminUpsertToolData, AdminUpsertToolVariables>;
}
export const adminUpsertToolRef: AdminUpsertToolRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminUpsertToolRef:
```typescript
const name = adminUpsertToolRef.operationName;
console.log(name);
```

### Variables
The `AdminUpsertTool` mutation requires an argument of type `AdminUpsertToolVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AdminUpsertToolVariables {
  id?: UUIDString | null;
  name: string;
  vendor?: string | null;
  category?: ToolCategory | null;
}
```
### Return Type
Recall that executing the `AdminUpsertTool` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminUpsertToolData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AdminUpsertToolData {
  tool_upsert: Tool_Key;
  auditLog_insert: AuditLog_Key;
}
```
### Using `AdminUpsertTool`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminUpsertTool, AdminUpsertToolVariables } from '@dataconnect/generated';

// The `AdminUpsertTool` mutation requires an argument of type `AdminUpsertToolVariables`:
const adminUpsertToolVars: AdminUpsertToolVariables = {
  id: ..., // optional
  name: ..., 
  vendor: ..., // optional
  category: ..., // optional
};

// Call the `adminUpsertTool()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminUpsertTool(adminUpsertToolVars);
// Variables can be defined inline as well.
const { data } = await adminUpsertTool({ id: ..., name: ..., vendor: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminUpsertTool(dataConnect, adminUpsertToolVars);

console.log(data.tool_upsert);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
adminUpsertTool(adminUpsertToolVars).then((response) => {
  const data = response.data;
  console.log(data.tool_upsert);
  console.log(data.auditLog_insert);
});
```

### Using `AdminUpsertTool`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, adminUpsertToolRef, AdminUpsertToolVariables } from '@dataconnect/generated';

// The `AdminUpsertTool` mutation requires an argument of type `AdminUpsertToolVariables`:
const adminUpsertToolVars: AdminUpsertToolVariables = {
  id: ..., // optional
  name: ..., 
  vendor: ..., // optional
  category: ..., // optional
};

// Call the `adminUpsertToolRef()` function to get a reference to the mutation.
const ref = adminUpsertToolRef(adminUpsertToolVars);
// Variables can be defined inline as well.
const ref = adminUpsertToolRef({ id: ..., name: ..., vendor: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminUpsertToolRef(dataConnect, adminUpsertToolVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tool_upsert);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tool_upsert);
  console.log(data.auditLog_insert);
});
```

## AdminDeleteTool
You can execute the `AdminDeleteTool` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
adminDeleteTool(vars: AdminDeleteToolVariables): MutationPromise<AdminDeleteToolData, AdminDeleteToolVariables>;

interface AdminDeleteToolRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AdminDeleteToolVariables): MutationRef<AdminDeleteToolData, AdminDeleteToolVariables>;
}
export const adminDeleteToolRef: AdminDeleteToolRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
adminDeleteTool(dc: DataConnect, vars: AdminDeleteToolVariables): MutationPromise<AdminDeleteToolData, AdminDeleteToolVariables>;

interface AdminDeleteToolRef {
  ...
  (dc: DataConnect, vars: AdminDeleteToolVariables): MutationRef<AdminDeleteToolData, AdminDeleteToolVariables>;
}
export const adminDeleteToolRef: AdminDeleteToolRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the adminDeleteToolRef:
```typescript
const name = adminDeleteToolRef.operationName;
console.log(name);
```

### Variables
The `AdminDeleteTool` mutation requires an argument of type `AdminDeleteToolVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AdminDeleteToolVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `AdminDeleteTool` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AdminDeleteToolData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AdminDeleteToolData {
  tool_delete?: Tool_Key | null;
  auditLog_insert: AuditLog_Key;
}
```
### Using `AdminDeleteTool`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, adminDeleteTool, AdminDeleteToolVariables } from '@dataconnect/generated';

// The `AdminDeleteTool` mutation requires an argument of type `AdminDeleteToolVariables`:
const adminDeleteToolVars: AdminDeleteToolVariables = {
  id: ..., 
};

// Call the `adminDeleteTool()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await adminDeleteTool(adminDeleteToolVars);
// Variables can be defined inline as well.
const { data } = await adminDeleteTool({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await adminDeleteTool(dataConnect, adminDeleteToolVars);

console.log(data.tool_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
adminDeleteTool(adminDeleteToolVars).then((response) => {
  const data = response.data;
  console.log(data.tool_delete);
  console.log(data.auditLog_insert);
});
```

### Using `AdminDeleteTool`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, adminDeleteToolRef, AdminDeleteToolVariables } from '@dataconnect/generated';

// The `AdminDeleteTool` mutation requires an argument of type `AdminDeleteToolVariables`:
const adminDeleteToolVars: AdminDeleteToolVariables = {
  id: ..., 
};

// Call the `adminDeleteToolRef()` function to get a reference to the mutation.
const ref = adminDeleteToolRef(adminDeleteToolVars);
// Variables can be defined inline as well.
const ref = adminDeleteToolRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = adminDeleteToolRef(dataConnect, adminDeleteToolVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tool_delete);
console.log(data.auditLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tool_delete);
  console.log(data.auditLog_insert);
});
```

## BootstrapAdmin
You can execute the `BootstrapAdmin` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
bootstrapAdmin(vars: BootstrapAdminVariables): MutationPromise<BootstrapAdminData, BootstrapAdminVariables>;

interface BootstrapAdminRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: BootstrapAdminVariables): MutationRef<BootstrapAdminData, BootstrapAdminVariables>;
}
export const bootstrapAdminRef: BootstrapAdminRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
bootstrapAdmin(dc: DataConnect, vars: BootstrapAdminVariables): MutationPromise<BootstrapAdminData, BootstrapAdminVariables>;

interface BootstrapAdminRef {
  ...
  (dc: DataConnect, vars: BootstrapAdminVariables): MutationRef<BootstrapAdminData, BootstrapAdminVariables>;
}
export const bootstrapAdminRef: BootstrapAdminRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the bootstrapAdminRef:
```typescript
const name = bootstrapAdminRef.operationName;
console.log(name);
```

### Variables
The `BootstrapAdmin` mutation requires an argument of type `BootstrapAdminVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface BootstrapAdminVariables {
  userId: string;
}
```
### Return Type
Recall that executing the `BootstrapAdmin` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `BootstrapAdminData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface BootstrapAdminData {
  user_update?: User_Key | null;
}
```
### Using `BootstrapAdmin`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, bootstrapAdmin, BootstrapAdminVariables } from '@dataconnect/generated';

// The `BootstrapAdmin` mutation requires an argument of type `BootstrapAdminVariables`:
const bootstrapAdminVars: BootstrapAdminVariables = {
  userId: ..., 
};

// Call the `bootstrapAdmin()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await bootstrapAdmin(bootstrapAdminVars);
// Variables can be defined inline as well.
const { data } = await bootstrapAdmin({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await bootstrapAdmin(dataConnect, bootstrapAdminVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
bootstrapAdmin(bootstrapAdminVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `BootstrapAdmin`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, bootstrapAdminRef, BootstrapAdminVariables } from '@dataconnect/generated';

// The `BootstrapAdmin` mutation requires an argument of type `BootstrapAdminVariables`:
const bootstrapAdminVars: BootstrapAdminVariables = {
  userId: ..., 
};

// Call the `bootstrapAdminRef()` function to get a reference to the mutation.
const ref = bootstrapAdminRef(bootstrapAdminVars);
// Variables can be defined inline as well.
const ref = bootstrapAdminRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = bootstrapAdminRef(dataConnect, bootstrapAdminVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

