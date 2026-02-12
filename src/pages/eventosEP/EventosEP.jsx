import React from "react";
import InfoCard from "../../components/header/infoCard/infoCard";
import empoderando from "../../assets/images/empoderando.png";
import tecnologia from "../../assets/images/tecnologia.png";
import primeiroEmprego from "../../assets/images/primeiroEmprego.png";
import S from "./eventosEP.module.scss";

export default function EventosEP() {
  return (
    <main className={S.main}>
      <h1>Eventos e Palestras</h1>
      <section>
        <article>
          <InfoCard
          img = {empoderando}
          alt = "Imagem de uma roda de conversa com vários jovens"
          subTitulo = "Empoderando Jovens para o Futuro"
          paragrafo = "Atividade: Palestra motivacional sobre liderança jovem e transformação social.Impacto: Inspirar adolescentes a se tornarem agentes de mudança em suas comunidades."
          textBotao = "Quero Doar"
          />
          </article>
          <article>
          <InfoCard
          img = {tecnologia}
          alt = "Imagem de um homem apontando e mostrando algo no computador para outras quatro pessoas"
          subTitulo = "Tecnologia que Transforma"
          paragrafo = "Atividade: Workshop de introdução à programação e inovação digital. Impacto: Preparar jovens para o mercado de trabalho através da tecnologia."
          textBotao = "Quero Doar"
          />
        </article>
        <article>
        <InfoCard
          img = {primeiroEmprego}
          alt = "Imagem de uma mulher com as mãos entrelaçadas e sorrindo durante uma palestra"
          subTitulo = "Carreira e Primeiro Emprego"
          paragrafo = "Atividade: Palestra com profissionais de RH sobre como preparar currículo, entrevistas e postura no mercado. Impacto: Ajudar jovens a conquistar oportunidades de trabalho."
          textBotao = "Quero Doar"
          />
        </article>
      </section>
    </main>
  );
}
