# Backend Guide — Building the C# / .NET API from scratch

This walks through how the `/backend` folder was built, so you can recreate it
yourself and understand each piece. The backend is an **ASP.NET Core Web API**:
a program that listens for HTTP requests and returns JSON.

## Mental model

A web API is just a program that answers questions over HTTP:

```
Browser/Frontend          Your API
─────────────────         ─────────────────────────────
GET /api/todos      ────►  "here are all the todos"  (JSON)
POST /api/todos     ────►  "ok, I created one"       (JSON)
DELETE /api/todos/3 ────►  "ok, it's gone"
```

Each of those lines is an **endpoint**. You write a C# method for each one.

---

## Step 1 — Install the .NET SDK

Download from https://dotnet.microsoft.com/download (8.0 LTS or newer). Verify:

```bash
dotnet --version
```

## Step 2 — Create the project

From scratch, you'd run:

```bash
dotnet new webapi --use-controllers -o backend
cd backend
dotnet run
```

`dotnet new webapi` scaffolds a starter API. `--use-controllers` gives you the
controller style used here (the alternative is "minimal APIs" — fine too, just
a different shape). This template already contains the result, so you only need
`dotnet run`.

## Step 3 — Understand the files

| File | Role |
|---|---|
| `Backend.csproj` | Project settings — the .NET version and options |
| `Program.cs` | Startup: registers services and the request pipeline |
| `Controllers/TodosController.cs` | The endpoints (GET/POST/PUT/DELETE) |
| `Models/Todo.cs` | The shape of a todo |
| `Services/TodoStore.cs` | Where todos are kept (in memory for now) |
| `appsettings.json` | Configuration (logging, etc.) |
| `Properties/launchSettings.json` | Which URL/port to run on locally |

## Step 4 — How a request flows

1. The browser sends `GET http://localhost:5081/api/todos`.
2. ASP.NET matches the URL to `TodosController.GetAll()` (because of the
   `[Route("api/todos")]` and `[HttpGet]` attributes).
3. That method asks `TodoStore` for the list and returns it.
4. .NET serializes the list to JSON and sends it back.

Open `Controllers/TodosController.cs` and read the comments — every endpoint is
labeled with the HTTP method and URL it answers.

## Step 5 — The two things beginners always trip on

### CORS
By default, a browser **blocks** a page on one origin (`localhost:5173`) from
calling an API on another (`localhost:5081`). `Program.cs` adds a CORS policy
that explicitly allows the frontend's origin. Without it, the frontend's
`fetch()` calls fail with a confusing console error — even though the API works
fine in the browser address bar.

### Ports
The frontend needs to know the backend's exact URL. It's hard-coded in
`frontend/src/api.ts` as `http://localhost:5081/api`. If you change the backend
port in `launchSettings.json`, update it there too (and in the CORS policy).

## Step 6 — Try it with Swagger

Run `dotnet run`, then open `http://localhost:5081/swagger`. Swagger gives you a
clickable UI to call every endpoint — a great way to test the backend *without*
the frontend.

---

## Next step: a real database (Entity Framework Core + SQLite)

The in-memory `TodoStore` forgets everything on restart. To persist data:

1. Add the packages:
   ```bash
   dotnet add package Microsoft.EntityFrameworkCore.Sqlite
   dotnet add package Microsoft.EntityFrameworkCore.Design
   ```
2. Create a `DbContext` (a class that represents your database) with a
   `DbSet<Todo> Todos`.
3. Register it in `Program.cs`:
   `builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlite("Data Source=app.db"));`
4. Create the database from your model:
   ```bash
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```
5. Inject `AppDbContext` into the controller instead of `TodoStore`, and use
   `_db.Todos` with `await _db.SaveChangesAsync()`.

This is the single most valuable upgrade — it's how real backends store data.
