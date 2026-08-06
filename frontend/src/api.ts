// This file is the "API client" — the single place that knows how to talk to
// the backend. The UI components import these functions instead of calling
// fetch() directly, which keeps networking logic out of the components.

// The backend's base URL. In a real app this comes from an environment
// variable; hard-coding it is fine while learning.
const API_BASE = "http://localhost:5081/api";


export interface ClaudeMessage{
  id: number;
  message: string;
  role: string;
}

//createClaudeMessage allows this function to be usable from other files, with string message as a parameter
//fetch is a browser function that will make an HTTP request and  return a ClaudeMessage type
export function createClaudeMessage(message: string): Promise<ClaudeMessage>
{
  return fetch (`${API_BASE}/claude_controller`, { //URL as first argument
    method: "POST",
    headers: {"Content-Type": "application/json"}, //tells backend what follows is JSON
    body: JSON.stringify({text: message}) //converts JS message into raw text
  }).then((r) => handle <ClaudeMessage>(r)); //.then runs an inline function (arrow function) after fetch, 
  //handle converts it ClaudeMessage format
}

// A small helper that throws if the response isn't OK, then parses JSON.
async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  // 204 No Content (e.g. after DELETE) has no body to parse.
  return res.status === 204 ? (undefined as T) : await res.json();
}



