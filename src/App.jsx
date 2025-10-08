import React from "react";
import GlobalStyle from "./styles/GlobalStyles"
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <main>
        <Home />
        <Sobre />
        <h3>Contato</h3>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;
