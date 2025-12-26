import { createRoot } from "react-dom/client";
import React from "react";
import App from './App'

const mainElement = document.getElementById('root');

createRoot(mainElement).render(
  <App />
)