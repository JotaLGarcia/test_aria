import React from "react";
import styled from "styled-components";

const AboutSection = styled.section`
  background-color: #f4f7fb;
  padding: 2rem;
  border-radius: 10px;
  margin: 2rem auto;
  max-width: 800px;
  color: #012448;
  line-height: 1.6;

  h2 {
    text-align: center;
    color: #012448;
    margin-bottom: 1rem;
  }

  p {
    margin-bottom: 1rem;
    text-align: justify;
    font-size: 1.1rem;
  }

  img {
    display: block;
    margin: 1.5rem auto;
    max-width: 100%;
    height: auto;
    border-radius: 8px;
  }

  @media (max-width: 768px) {
    padding: 1.2rem;
  }
`;

function About() {
  return (
    <AboutSection id="sobre" aria-labelledby="titulo-sobre">
      <h2 id="titulo-sobre">Sobre o Projeto</h2>

      <p>
        O projeto <strong>Educação Inclusiva</strong> nasceu com o objetivo de
        promover o acesso igualitário à informação e ao aprendizado. Entendemos
        que a web deve ser um espaço acessível para todas as pessoas — incluindo
        aquelas com deficiências visuais, motoras, auditivas ou cognitivas.
      </p>

      <img
        src="https://inicie.digital/wp-content/uploads/2024/04/inicie_blog_dia_nacional_educacao_inclusiva.jpg"
        alt="Ilustração mostrando pessoas diversas aprendendo juntas"
      />

      <p>
        Acreditamos que a inclusão digital é um passo fundamental para uma
        sociedade mais justa e acolhedora. Quando garantimos que todos possam
        acessar o mesmo conteúdo, fortalecemos não apenas o aprendizado, mas
        também o respeito e a empatia.
      </p>
      
    </AboutSection>
  );
}

export default About;
