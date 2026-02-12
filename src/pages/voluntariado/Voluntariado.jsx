import React from "react";
import InfoCard from "../../components/header/infoCard/infoCard";
import mutiraoReciclagem from "../../assets/images/mutiraoReciclagem.png";
import aulasTecnologia from "../../assets/images/aulasTecnologia.png";
import esporteIclusao from "../../assets/images/esporteInclusao.png";
import S from "./voluntariado.module.scss";

export default function Voluntariado() {
  return (
    <main className={S.main}>
      <h1>Voluntariado</h1>
      <section>
        <article>
          <InfoCard
          img = {mutiraoReciclagem}
          alt = "Imagem de três pessoas carregando caixas com materiais para reciclagem"
          subTitulo = "Mutirão de Reciclagem"
          paragrafo = "Coletar materiais recicláveis e orientar sobre descarte consciente."
          textBotao = "Quero Doar"
          />
          </article>
          <article>
          <InfoCard
          img = {aulasTecnologia}
          alt = "Imagem de cinco pessoas em frente ao computador aprendendo sobre tecnologia"
          subTitulo = "Aulas de Tecnologia"
          paragrafo = "Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital."
          textBotao = "Quero Doar"
          />
        </article>
        <article>
        <InfoCard
          img = {esporteIclusao}
          alt = "Imagem de um professor passando um exercício para idosas e idosos"
          subTitulo = "Esporte e Inclusão"
          paragrafo = "Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens."
          textBotao = "Quero Doar"
          />
        </article>
      </section>
    </main>
  );
}
