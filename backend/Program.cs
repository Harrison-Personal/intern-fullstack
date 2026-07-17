// Program.cs is the entry point of the .NET app. It configures services and
// the HTTP request pipeline, then starts the web server.

using Backend.Services;

var builder = WebApplication.CreateBuilder(args);


// --- Register services (dependency injection) ---

// Adds support for controller classes (our TodosController).
builder.Services.AddControllers();

// Our in-memory data store. AddSingleton = one shared instance for the whole app,
// so todos persist while the server is running.

builder.Services.AddSingleton<Backend.Services.ClaudeService>();


// CORS = Cross-Origin Resource Sharing. The browser blocks the frontend
// (localhost:5173) from calling the backend (localhost:5081) unless the backend
// explicitly allows it. This policy says "let the Vite dev server in."
const string FrontendCors = "AllowFrontend";
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCors, policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// Adds OpenAPI/Swagger metadata so you can explore the API in a browser.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// --- Configure the HTTP pipeline (order matters) ---

if (app.Environment.IsDevelopment())
{
    // Swagger UI is available at http://localhost:5081/swagger while developing.
    app.UseSwagger();
    app.UseSwaggerUI();
}



app.UseCors(FrontendCors);  // must come before MapControllers
app.MapControllers();       // wires up the [Route] attributes on our controllers

app.Run();
