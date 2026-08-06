using Backend.Models;
using Backend.Services;
//all tools neccesary to build a class and respond to web requests
using Microsoft.AspNetCore.Mvc;
using Anthropic;
using Anthropic.Models.Messages;
namespace Backend.Controllers;


//treat class as a Web API controller
[ApiController]
//base URL path
[Route("api/claude_controller")]

//inheriting the ControllerBase class provided by Asp.Net Core
public class ClaudeController : ControllerBase
{
  private readonly ClaudeService claude_reference;
  


//constructor
  public ClaudeController(ClaudeService placeholder)
    {
        claude_reference = placeholder;
    }

  [HttpPost] //handles post request from frontend at this URL(frontend sends in data converted to string object, "body")
  //method can also return an HTTP request with Action Result
  public async Task<ActionResult <ClaudeMessage>> Create(CreateClaudeMessageRequest body)
    {
        
       return await claude_reference.Send(body.Text);

    }
    // what shape of data the frontend is allowed to send in, property needs to be converted
    public record CreateClaudeMessageRequest(string Text);
}