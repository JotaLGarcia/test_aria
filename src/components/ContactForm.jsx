import React from "react";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;

  label{
    color: #240078;
    font-weight: bolder;
  }

  input{
    background-color: #8ff6f6;
    border: 1px solid #000000;
  }

  textarea{
    background-color: #8ff6f6;
    border: 1px solid #000000;
  }
`
;

function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
};
  
  return (
    <Form onSubmit={handleSubmit} aria-label="Formulário de contato" id="contato">
      <label htmlFor="name">Nome:</label>
      <input type="text"
            id="name"
            name="name"
            placeholder="Digite seu nome"
            required />

      <label htmlFor="email">E-mail:</label>
      <input type="email"
            id="email"
            name="email"
            placeholder="Digite seu e-mail"
            required />

      <label htmlFor="message">Mensagem:</label>
      <textarea id="message"
            name="message"
            rows="5"
            placeholder="Escreva sua mensagem..."
            required />

      <button type="submit" aria-label="Enviar mensagem">Enviar</button>
    </Form>
  );
}

export default ContactForm;
