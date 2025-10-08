import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background-color: #2c2c2c;
  color: #fe6d6d;
  text-align: center;
  padding: 1rem;
  margin-top: 2rem;
`;

function Footer() {
  return (
    <FooterContainer>
      <p>
        © 2025 - Todos Direitos Reservados 
      </p>
    </FooterContainer>
  );
}

export default Footer;
