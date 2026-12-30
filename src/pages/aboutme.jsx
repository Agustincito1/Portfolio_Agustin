import React, { useState, useEffect, useRef } from "react";
import './../style/index.css'; 
import ScrollReveal from '../functions/ScrollReveal.jsx';
import aboutme from "../data/aboutme.json";

function Aboutme() {

  return (
      <>
       <ScrollReveal>
          <section>
            <img src="./public/pageImgs/yo.webp" alt="Agustin" className="rounded-[50%] w-[20vw] h-[20vw] max-w-[200px] max-h-[200px] min-w-[100px] min-h-[100px] mx-auto" />
            <h2 className="titleHard text-[var(--lv)] " >
              I’M 
              <span className="text-[var(--am)]">{aboutme.nombre}</span>
            </h2>
            <p className="Text text-[var(--bh)] font-thin">
              {aboutme.descripcion}
            </p>
          </section>
          <section >

            {aboutme.educacion.map((item, index) => (
              <article key={index}>
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  <img src={item.imagen} alt={item.alt} />
                  <h3>{item.titulo}</h3>
                  <h4>{item.fecha}</h4>
                </a>
              </article>
            }
          </section>
        </ScrollReveal>
      </>
    )
}

export default Aboutme