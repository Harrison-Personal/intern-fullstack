using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

// A controller groups related API endpoints. The attributes below mean every
// route in this class starts with "/api/todos".
[ApiController]
[Route("api/todos")]
public class TodosController : ControllerBase
{
    private readonly TodoStore _store;

    // The TodoStore is "injected" here automatically because we registered it
    // in Program.cs. We don't create it ourselves.
    public TodosController(TodoStore store) => _store = store;

    // GET /api/todos  ->  return the full list
    [HttpGet]
    public ActionResult<IEnumerable<Todo>> GetAll() => _store.GetAll();

    // GET /api/todos/5  ->  return one todo, or 404 if it doesn't exist
    [HttpGet("{id:int}")]
    public ActionResult<Todo> GetById(int id)
    {
        var todo = _store.GetById(id);
        return todo is null ? NotFound() : todo;
    }

    // POST /api/todos  ->  create a new todo from the request body
    [HttpPost]
    public ActionResult<Todo> Create(CreateTodoRequest body)
    {
        if (string.IsNullOrWhiteSpace(body.Title))
            return BadRequest("Title is required.");

        var todo = _store.Add(body.Title);
        // 201 Created, with a Location header pointing at the new resource.
        return CreatedAtAction(nameof(GetById), new { id = todo.Id }, todo);
    }

    // PUT /api/todos/5  ->  replace an existing todo
    [HttpPut("{id:int}")]
    public ActionResult<Todo> Update(int id, UpdateTodoRequest body)
    {
        var updated = _store.Update(id, body.Title, body.IsDone);
        return updated is null ? NotFound() : updated;
    }

    // DELETE /api/todos/5  ->  remove a todo
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var removed = _store.Delete(id);
        return removed ? NoContent() : NotFound();
    }
}

// These small "request" records describe exactly what the frontend must send.
// Keeping them separate from the Todo model is a good habit — the client
// shouldn't be allowed to set the Id, for example.
public record CreateTodoRequest(string Title);
public record UpdateTodoRequest(string Title, bool IsDone);
