// entry point Vite expects
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css"; // global styles

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
