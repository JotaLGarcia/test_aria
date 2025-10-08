import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 100%;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
    background-color:rgb(227, 249, 254);
    line-height: 1.6;
  }

  a {
    text-decoration: none;
  }

  a:focus, button:focus, input:focus, textarea:focus {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }

  main {
    padding: 1.5rem;
    max-width: 800px;
    margin: 0 auto;
  }

  header, nav, main, section, footer {
    display: block;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  button {
    background-color: #B6BDC2;
    padding: 0.75rem 1.25rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1em;
    transition: 0.3s;
  }

  button:hover, button:focus{
    background-color: #004b99;
    outline: 1px solid #ffffff;
    color: #ffffff;
  }

  /* Responsividade simples */
  @media (max-width: 768px) {
    body {
      font-size: 0.95rem;
    }
  }
`;

export default GlobalStyle;
