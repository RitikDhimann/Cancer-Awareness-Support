
import Landing from "./component/LandingPage";
import Quotes from "./component/Quote";
import Contact from "./component/Contact";
import Dashboard from "./component/Dashboard";

import "./App.css";
import Footer from "./component/Footer";
import Header from "./component/Header";

function App() {
  return (
    <div className="app">
      
      <Header />

      <main>
        <Landing />
        <Quotes />
        <Contact />
        <Dashboard />

      </main>
      <Footer />

    </div>
  );
}

export default App;
