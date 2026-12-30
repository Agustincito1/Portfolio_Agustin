import React, { useState, useEffect, useRef } from "react";
import './../style/index.css'; 
import ScrollReveal from '../functions/ScrollReveal.jsx';


function Aboutme() {

  return (
      <>
       <ScrollReveal>
          <section>
            <img src="./public/pageImgs/yo.webp" alt="Agustin" className="rounded-[50%] w-[20vw] h-[20vw] max-w-[200px] max-h-[200px] min-w-[100px] min-h-[100px] mx-auto" />
            <h2 className="titleHard text-[var(--lv)] " >
              I’M 
              <span className="text-[var(--am)]">LAZARO ARDEOLA</span>
            </h2>
            <p className="Text text-[var(--bh)] font-thin">
                  Desarrollador en constante evolución, enfocado en superar límites, aprender continuamente y crear soluciones.
            </p>
          </section>
          <section >
            <article>
              <img src="./public/pageImgs/school.webp" alt="secundaria" />
              <h3>TÉCNICO EN INFORMÁTICA PROFESIONAL Y PERSONAL</h3>
              <h4>2019 - 2024</h4>
            </article>
            <article>
              <img src="./public/pageImgs/university.webp" alt="universidad" />
              <h3>ANALISTA EN SISTEMAS DE COMPUTACION </h3>
              <h4>2024-2027</h4>
            </article>
          </section>
        </ScrollReveal>
      </>
    )
}

export default Aboutme