import React from "react";
import QuickAccess from "./components/QuickAccess";
import Preview from "./components/Preview";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h2>Quick Access</h2>
      <QuickAccess />
      <Preview />
    </div>
  );
}

export default App;
