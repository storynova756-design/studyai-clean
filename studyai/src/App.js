import { useState, useEffect } from "react";
import "./App.css";
import { askAI } from "./gemini";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "./firebase";

function App() {

  const [user, setUser] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem("messages");
    return savedMessages ? JSON.parse(savedMessages) : [];
  });

  const [homework, setHomework] = useState("");

  const [homeworks, setHomeworks] = useState(() => {
    const savedHomework = localStorage.getItem("homeworks");
    return savedHomework ? JSON.parse(savedHomework) : [];
  });

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();

  }, []);

  useEffect(() => {
    localStorage.setItem(
      "messages",
      JSON.stringify(messages)
    );
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(
      "homeworks",
      JSON.stringify(homeworks)
    );
  }, [homeworks]);

  async function signup() {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Signup Successful");

    } catch (error) {

      alert(error.message);
    }
  }

  async function login() {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful");

    } catch (error) {

      alert(error.message);
    }
  }

  async function logout() {

    await signOut(auth);
  }

  async function handleAsk() {

    if (!question) return;

    const userMessage = {
      type: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {

      const aiReply = await askAI(question);

      const aiMessage = {
        type: "ai",
        text: aiReply,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

    } catch (error) {

      const errorMessage = {
        type: "ai",
        text: "Error getting AI response.",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);
    }

    setQuestion("");
  }

  function addHomework() {

    if (!homework) return;

    setHomeworks((prev) => [
      ...prev,
      homework,
    ]);

    setHomework("");
  }

  function deleteHomework(index) {

    const updated = homeworks.filter(
      (_, i) => i !== index
    );

    setHomeworks(updated);
  }

  if (!user) {

    return (

      <div className="app">

        <h1 className="title">
          StudyAI 🔐
        </h1>

        <div className="card">

          <h2>Login / Signup</h2>

          <div className="input-area">

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          <div className="input-area">

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

          </div>

          <div className="input-area">

            <button onClick={signup}>
              Signup
            </button>

            <button onClick={login}>
              Login
            </button>

          </div>

        </div>

      </div>
    );
  }

  return (

    <div className="app">

      <h1 className="title">
        StudyAI 🤖
      </h1>

      <button
        onClick={logout}
        className="delete-btn"
      >
        Logout
      </button>

      <div className="chat-box">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`message ${msg.type}`}
          >
            {msg.text}
          </div>

        ))}

      </div>

      <div className="input-area">

        <input
          type="text"
          placeholder="Ask anything..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
        />

        <button onClick={handleAsk}>
          Ask AI
        </button>

      </div>

      <div className="cards">

        <div className="card">

          <h2>
            📅 AI Timetable Generator
          </h2>

          <p>
            Ask AI to make study plans.
          </p>

        </div>

        <div className="card">

          <h2>
            📚 Homework Tracker
          </h2>

          <div className="input-area">

            <input
              type="text"
              placeholder="Add homework..."
              value={homework}
              onChange={(e) =>
                setHomework(e.target.value)
              }
            />

            <button onClick={addHomework}>
              Add
            </button>

          </div>

          <div>

            {homeworks.map((hw, index) => (

              <div
                key={index}
                className="homework-item"
              >

                <span>{hw}</span>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteHomework(index)
                  }
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;