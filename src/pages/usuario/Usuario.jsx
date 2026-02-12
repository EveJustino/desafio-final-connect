import React from "react";
import { CiLocationOn } from "react-icons/ci";
import S from "./Usuario.module.scss"


export default function Usuario() {
  return (
    <main className={S.main}>
      <section>
        <img src="https://avatars.githubusercontent.com/u/88124314?s=400&u=6089f5dd05fca1049a858baf7e5e9390143df666&v=4" alt="" />
        <div className={S.div}>
          <h1>Laye Justino</h1>
          <h2>Voluntário Ativo</h2>
          <p></p> '' 
          <ul>
            <li>
              <CiLocationOn />
              São Paulo, SP
              </li>
            <li>
              layeproducao@gmail.com
              </li>
            <li>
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
