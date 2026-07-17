import { useState } from "react";
import {
  type ClaudeMessage,
  createClaudeMessage,
} 

from "./api";

export default function Claude()
{
    //save an array of ChatMessage objects
    //([]) - means an empty array will be the first value loaded at start
    //[first value, function to change first value]
  const [message, setMessage] = useState<ClaudeMessage[]>([]);
  //initial empty string in chat box
  const [newMessage, setNewMessage] = useState("");
  //type is either string or null, null is staring value
  const[error, setError] = useState<string | null>(null);
  const[loading, setLoading] = useState(false);

  //handler function, displays two messages
  //e: event that just happened shorthand
  //React.FormEvent: type from React library
    async function handleAdd(e: React.FormEvent) {

      //prevent the defualt HTML response to a form submission
      e.preventDefault();
      
      const text = newMessage.trim();
      if (!text) 
        //stops executinng the rest of the function if this is true
        return;
      //every handles uses try/catch when sending requests to backend
      
      setLoading(true);

      try {
        const created = await createClaudeMessage(text);
        //object literal inserted to return user's messages 
        setMessage((oldMessages) => [...oldMessages, {id : oldMessages.length, message : text, role : "user"}, created]); // add to the list
        setNewMessage("");

      } 
      catch (error)
      {
        setError(String(error));
      }
      finally{
        setLoading(false);
      }
    }

     return (
    <main className="container">
      <h1>Apex</h1>
      <p className="subtitle">
        What can Apex do for you Today?
      </p>

      {error && (
        <p className="error">
          {error}
          <br />
          Is the backend running on <code>http://localhost:5081</code>?
        </p>
      )}

      <form onSubmit={handleAdd} className="add-form">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Send Apex a Message"
          aria-label="New Apex Message"
        />
        <button type="submit">Send</button>
      </form>
       
      {loading ? 
      (<p>Loading…</p>) : (
        <ul className="input-message">
          {message.map((text) => (
            <li key={text.id} className={text.role == "user" ?  "user" :  "Apex"}>

                <span>{`${text.role} : ${text.message}`}
                </span>

            </li>
          ))}

          
        </ul>
      )}
    </main>
  );

}