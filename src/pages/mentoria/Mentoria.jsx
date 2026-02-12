import React from "react";
import InfoCard from "../../components/header/infoCard/infoCard";
import carreira from "../../assets/images/carreira.png";
import experiencia from "../../assets/images/experiencia.png";
import acompanhamento from "../../assets/images/acompanhamento.png";
import S from "./mentoria.module.scss";

export default function Mentoria() {
  return (
    <main className={S.main}>
      <h1>Mentorias</h1>
      <section>
        <article>
          <InfoCard
          img = {carreira}
          alt = "Imagem das mãos de três pessoas numa reunião de trabalho"
          subTitulo = "Mentoria de Carreira e Emprego"
          paragrafo = "Orientação sobre currículo, entrevistas e primeiros passos no mercado de trabalho."
          textBotao = "Quero Doar"
          />
          </article>
          <article>
          <InfoCard
          img = {experiencia}
          alt = "Imagem de cinco pessoas sorrindo e compartilhando algo no computador"
          subTitulo = "Compartilhe Experiência"
          paragrafo = "Oriente jovens e profissionais iniciantes em sua área."
          textBotao = "Quero Doar"
          />
        </article>
        <article>
        <InfoCard
          img = {acompanhamento}
          alt = "Imagem de uma mulher mostrando algo no computador para outra mulher"
          subTitulo = "Acompanhamento"
          paragrafo = "Participe como guia em jornadas de aprendizado e desenvolvimento."
          textBotao = "Quero Doar"
          />
        </article>
      </section>
    </main>
  );
}
