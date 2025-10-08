import React from "react";
import styled, { keyframes } from "styled-components";

const gradientFlow = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const HeaderContainer = styled.header`
  background-color: #012448;
  color: white;
  padding: 1.5rem 0;
  text-align: center;
`;

const Title = styled.h1`
  font-weight: bold;
  letter-spacing: 5px;
  font-size: 2rem;
  background: linear-gradient(270deg, #f461bc, #4acff8);
  
  background-size: 300% 250%;
  background-clip: text;

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  animation: ${gradientFlow} 5s ease infinite;
  margin-bottom: 1rem;
`;

const Nav = styled.nav`
  background-color: #023b73;
  padding: 0.8rem 0;

  a {
    margin: 0 1rem;
    color: white;
    font-weight: bold;
    transition: 0.5s ease;
  }

  a:hover, a:focus{
    color: #ff0088;
    outline: 1px solid #023b73;
  }
`;

function Header() {
  return (
    <HeaderContainer>
      <Title>Educação Inclusiva</Title>

      <Nav role="navigation" aria-label="Menu principal">
        <a href="#home">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </Nav>
    </HeaderContainer>
  );
}

export default Header;
