import { useState } from "react";
import "./App.css";
import { faker } from "@faker-js/faker";

const App = () => {
  const username = faker.person.firstName();
  const avatar = faker.image.avatar();

  const [messages, setMessages] = useState<string[]>([]);

  return (
    <>
      <img
        src={avatar}
        alt="avatar"
        width="250"
        style={{ borderRadius: "50%",
            marginBottom: "20px"
         }}
      />

      <p
        style={{
            fontSize: "40px",
            fontWeight: "bold",
            color: "Black",
            backgroundColor: "white",
            padding: "8px",
            borderRadius: "5px",
            marginBottom: "30px"
        }}
      >
        {username}
      </p>

      <h1 
      style={{ 
        marginBottom: "30px",
        color: "yellow",
        fontSize: "60px"}}>
        Nusrat's Chatroom
      </h1>

      <p
      style={{ 
        marginBottom: "30px",
        color: "lightblue",
        fontSize: "40px"
        }}>
        Total messages: {messages.length}
      </p>

      {messages.map((text, index) => (
        <p key={index}>
          {index + 1}. {text}
        </p>
      ))}

      <form
        onSubmit={(event) => {
          event.preventDefault();

          const new_message =
            (event.target as any).incoming_text.value;

          setMessages([...messages, new_message]);

          (
            document.getElementById(
              "incoming_text"
            ) as HTMLInputElement
          ).value = "";
        }}
      >
        <input
          name="incoming_text"
          id="incoming_text"
        />

        <button type="submit">
          Send
        </button>
      </form>

      <hr />

      <p
      style={{ 
        marginBottom: "20px",
        color: "red",
        fontSize: "35px"}}>
        Created by Nusrat Jerin
      </p>
    </>
  );
};

export default App;