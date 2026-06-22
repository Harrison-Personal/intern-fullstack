using Backend.Models;

namespace Backend.Services;

// A simple in-memory store. It holds todos in a list while the server runs.
// Restarting the server resets the data. Swap this out for a real database
// (Entity Framework Core) when you're ready — see the backend guide.
public class TodoStore
{
    private readonly List<Todo> _todos = new()
    {
        new Todo { Id = 1, Title = "Learn the backend", IsDone = true },
        new Todo { Id = 2, Title = "Learn the frontend", IsDone = false },
        new Todo { Id = 3, Title = "Connect them together", IsDone = false },
    };
    private int _nextId = 4;

    public List<Todo> GetAll() => _todos;

    public Todo? GetById(int id) => _todos.FirstOrDefault(t => t.Id == id);

    public Todo Add(string title)
    {
        var todo = new Todo { Id = _nextId++, Title = title, IsDone = false };
        _todos.Add(todo);
        return todo;
    }

    public Todo? Update(int id, string title, bool isDone)
    {
        var todo = GetById(id);
        if (todo is null) return null;
        todo.Title = title;
        todo.IsDone = isDone;
        return todo;
    }

    public bool Delete(int id)
    {
        var todo = GetById(id);
        if (todo is null) return false;
        _todos.Remove(todo);
        return true;
    }
}
