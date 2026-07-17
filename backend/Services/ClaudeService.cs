using Backend.Models;
using Microsoft.Extensions.AI;
using Anthropic;
using Anthropic.Models.Messages;
namespace Backend.Services;


public class ClaudeService{

    private readonly List<ClaudeMessage> _chatmessages = new();

    private readonly AnthropicClient _anthropicclient = new();

    private readonly List<MessageParam> _claudemessages = new();
    private int _chatId = 0;
   public ClaudeMessage Add(string message, string role)
    { 
        var chatmessage = new ClaudeMessage {Id = _chatId++, Message = message, Role = role};
        _chatmessages.Add(chatmessage);
        return chatmessage;
        
    }

    public async Task<ClaudeMessage> Send(string chatmessage)    
    {
        //creates a local object
        Add(chatmessage,"user");
        _claudemessages.Clear();

        foreach (var message in _chatmessages){
           if(message.Role  == "user")
            {
                var claudeUserMessage = new MessageParam{Content = message.Message, Role = Role.User};
                _claudemessages.Add(claudeUserMessage);
                continue;
            }
            else{
                var claudeMessage = new MessageParam{Content = message.Message, Role = Role.Assistant};
                _claudemessages.Add(claudeMessage);
                continue;
            }
        }

        var request = new MessageCreateParams{Model = Model.ClaudeSonnet4_6, Messages = _claudemessages, MaxTokens = 128000 };

        var claude_return =  await _anthropicclient.Messages.Create(request);

        ClaudeMessage? return_text = null;
    
        foreach (var item in claude_return.Content)
        {
            if(item.Value is TextBlock text_chunk)
            {
                return_text = Add(text_chunk.Text, "Apex");
            }
            
        }

        return return_text;

    }
}



