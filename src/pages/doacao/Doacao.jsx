import React from "react";
import InfoCard from "../../components/header/infoCard/infoCard";
import iGFamilia from "../../assets/images/iGFamilia.png";
import projFuturo from "../../assets/images/projFuturo.png";
import conectaJovem from "../../assets/images/conectaJovem.png";
import S from "./doacao.module.scss";

export default function Doacao() {
  return (
    <main className={S.main}>
      <h1>Doação</h1>
      <section>
        <article>
          <InfoCard
          img = {iGFamilia}
          alt = "Imagem de uma pessoa segurando uma caixa com alimentos não perecíveis"
          subTitulo = "Instituto Grande Família"
          paragrafo = "Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade."
          textBotao = "Quero Doar"
          />
          </article>
          <article>
          <InfoCard
          img = {projFuturo}
          alt = "Imagem de cinco livros em pé"
          subTitulo = "Projeto Futuro na Escola"
          paragrafo = "Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura."
          textBotao = "Quero Doar"
          />
        </article>
        <article>
        <InfoCard
          img = {conectaJovem}
          alt = "Imagem de duas pessoas montando duas cpu's"
          subTitulo = "Instituto Conecta Jovem"
          paragrafo = "Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital e novas oportunidades."
          textBotao = "Quero Doar"
          />
        </article>
      </section>

    </main>
  );
}
