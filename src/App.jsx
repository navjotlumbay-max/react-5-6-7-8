import React from "react";
import "./App.css";

// Component imports
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClickButton from "./components/ClickButton";
import GreetUser from "./components/GreetUser"; 

// Hook-based component imports
import Counter from "./hooks/Counter";
import LoginControl from "./hooks/LoginControl";
import Timer from "./hooks/Timer"; // ✅ Fixed capitalization

function App() {
  const appTitle = "My First React Application";
  const year = new Date().getFullYear();

  return (
    <div id="container">
      {/* Header Section */}
      <Header title={appTitle} />

      {/* Main Content */}
      <main>
        <p>Welcome to my first React application!</p>

        {/* Functional Components */}
        <ClickButton />
        <GreetUser />  

        {/* Hook Components */}
        <Counter />
        <LoginControl />
        
        {/* Timer Section */}
        <section>
          <h2>My Timer App</h2>
          <Timer />
        </section>
      </main>

      {/* Footer Section */}
      <Footer copyright={`© ${year} My First React App`} />
    </div>
  );
}

export default App;
