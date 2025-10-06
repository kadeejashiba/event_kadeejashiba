import React from "react";
import Header from "./components/header";
import EventDetails from "./components/eventDetails";
import Schedule from "./components/schedule";
import Footer from "./components/footer";

function App() {
  return (
    <div className="App">
      <Header />
      <EventDetails />
      <Schedule />
      <Footer />
    </div>
  );
}

export default App;