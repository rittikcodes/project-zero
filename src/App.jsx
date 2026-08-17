import { useState } from "react";
import Login from "./pages/Login";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white">
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

        <Login />
      </div>
    </div>
  );
}

export default App;
