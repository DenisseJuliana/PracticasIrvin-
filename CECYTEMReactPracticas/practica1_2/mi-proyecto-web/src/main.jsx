import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";      // App.jsx también está en src/
import "./index.css";             // index.css también está en src/

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


