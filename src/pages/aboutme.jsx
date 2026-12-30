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
              <span className="text-[var(--am)]"></span>
            </h2>
            <p className="Text text-[var(--bh)] font-thin">
                  
            </p>
          </section>
          <section >
            <article>
              <img src="./public/pageImgs/school.webp" alt="secundaria" />
              <h3></h3>
              <h4></h4>
            </article>
          </section>
        </ScrollReveal>
      </>
    )
}

export default Aboutme