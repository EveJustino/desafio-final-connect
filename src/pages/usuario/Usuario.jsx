import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineEmail } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import S from "./Usuario.module.scss"


export default function Usuario() {
  return (
    <main className={S.main}>
      <section>
        <img src="https://avatars.githubusercontent.com/u/88124314?s=400&u=6089f5dd05fca1049a858baf7e5e9390143df666&v=4" alt="" />
        <div className={S.div}>
          <h1>Laye Justino</h1>
          <h2>Voluntário Ativo</h2>
          <p>Sou uma pessoa movida pela conexão com a natureza, encontro alegria em ver as pessoas progredindo e crescerem ao meu redor, vibro com a energia do maracatu e sou apaixonada por ver meus projetos de programação saindo do papel e ganhando vida através do código.
          </p>
          <ul>
            <li>
              <CiLocationOn />
              São Paulo, SP
              </li>
            <li>
              <MdOutlineEmail />
              layeproducao@gmail.com
              </li>
            <li>
              <SlCalender />
              Membro desde janeiro de 2022
              </li>
          </ul>
          <ul>
            <li>Educação</li>
            <li>Meio Ambiente</li>
            <li>Assistência Social</li>
            <li>Design</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
