namespace Backend.Models;

// A "model" is a plain C# class describing the shape of our data.
// When this is sent to the frontend, .NET converts it to JSON automatically,
// e.g. { "id": 1, "title": "Learn .NET", "isDone": false }.
public class Todo
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public bool IsDone { get; set; }
}
