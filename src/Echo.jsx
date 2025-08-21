import { useState, useEffect, useRef } from "react";

export default function Echo() {
  //all the msgs and the setter for them
  const [msgs, setMsgs] = useState([]);
  //the input ie. msg to send and the setter for it
  const [input, setInput] = useState("");
  //a reference to avoid reruns in component context
  const wsRef = useRef(null);

  useEffect(() => {
    //create websockets reference
    const ws = new WebSocket("wss://ws.postman-echo.com/raw");
    wsRef.current = ws;

    //add listener for messages coming back
    ws.addEventListener("message", (event) => {
      //update messages by adding the new msg to the list
      setMsgs((prevMsgs) => [...prevMsgs, event.data]);
      //console log the message that came back
      console.log("received:", event.data);
    });

    //useeffect hook cleanup
    return () => {
      ws.close();
    };
  }, []);

// basic function to send the message
function send() {
  //some validation: make sure wsref is valid and that there is text entered
    if (
      wsRef.current &&
      wsRef.current.readyState === WebSocket.OPEN &&
      input.trim() !== ""
    ) {
      //send the message from the input
      wsRef.current.send(input);
      //log out the sent message
      console.log("sent:", input);
      //clear the input for nicer ux
      setInput("");
    }
  };

  //input: bind value to input and update it whenever the input changes
  //button: fire send function on click
  //list: list the msgs and use a key in case we need them later (eg remove)
  return (
    <div>
      <h2>Messages</h2>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          onClick={()=>send}
        >
          Send
        </button>
      </div>

      <ul>
        {msgs.map((msg, i) => (
          <li key={i}>
            {msg}
          </li>
        ))}
      </ul>
    </div>
  );
}