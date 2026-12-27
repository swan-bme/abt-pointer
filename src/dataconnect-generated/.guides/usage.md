# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useUpsertUser, useCreateProject, useUpdateProject, useAddProjectUpdate, useDeleteProject, useCreateReport, useUpdateReport, useDeleteReport, useUpsertSystemPrompt, useDeleteSystemPrompt } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useUpsertUser(upsertUserVars);

const { data, isPending, isSuccess, isError, error } = useCreateProject(createProjectVars);

const { data, isPending, isSuccess, isError, error } = useUpdateProject(updateProjectVars);

const { data, isPending, isSuccess, isError, error } = useAddProjectUpdate(addProjectUpdateVars);

const { data, isPending, isSuccess, isError, error } = useDeleteProject(deleteProjectVars);

const { data, isPending, isSuccess, isError, error } = useCreateReport(createReportVars);

const { data, isPending, isSuccess, isError, error } = useUpdateReport(updateReportVars);

const { data, isPending, isSuccess, isError, error } = useDeleteReport(deleteReportVars);

const { data, isPending, isSuccess, isError, error } = useUpsertSystemPrompt(upsertSystemPromptVars);

const { data, isPending, isSuccess, isError, error } = useDeleteSystemPrompt(deleteSystemPromptVars);

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { upsertUser, createProject, updateProject, addProjectUpdate, deleteProject, createReport, updateReport, deleteReport, upsertSystemPrompt, deleteSystemPrompt } from '@dataconnect/generated';


// Operation UpsertUser:  For variables, look at type UpsertUserVars in ../index.d.ts
const { data } = await UpsertUser(dataConnect, upsertUserVars);

// Operation CreateProject:  For variables, look at type CreateProjectVars in ../index.d.ts
const { data } = await CreateProject(dataConnect, createProjectVars);

// Operation UpdateProject:  For variables, look at type UpdateProjectVars in ../index.d.ts
const { data } = await UpdateProject(dataConnect, updateProjectVars);

// Operation AddProjectUpdate:  For variables, look at type AddProjectUpdateVars in ../index.d.ts
const { data } = await AddProjectUpdate(dataConnect, addProjectUpdateVars);

// Operation DeleteProject:  For variables, look at type DeleteProjectVars in ../index.d.ts
const { data } = await DeleteProject(dataConnect, deleteProjectVars);

// Operation CreateReport:  For variables, look at type CreateReportVars in ../index.d.ts
const { data } = await CreateReport(dataConnect, createReportVars);

// Operation UpdateReport:  For variables, look at type UpdateReportVars in ../index.d.ts
const { data } = await UpdateReport(dataConnect, updateReportVars);

// Operation DeleteReport:  For variables, look at type DeleteReportVars in ../index.d.ts
const { data } = await DeleteReport(dataConnect, deleteReportVars);

// Operation UpsertSystemPrompt:  For variables, look at type UpsertSystemPromptVars in ../index.d.ts
const { data } = await UpsertSystemPrompt(dataConnect, upsertSystemPromptVars);

// Operation DeleteSystemPrompt:  For variables, look at type DeleteSystemPromptVars in ../index.d.ts
const { data } = await DeleteSystemPrompt(dataConnect, deleteSystemPromptVars);


```