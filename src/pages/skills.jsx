import React from 'react';
import ImageSkill from '../components/skills/img';
import ScrollReveal from '../functions/ScrollReveal.jsx';

function Skill() {
    return (
      <>
       <ScrollReveal>
            <section className=" mb-[15%] mt-[10%] max-w-[85vw] w-full  grid gap-[5%] font-bold text-[var(--bh)] ">
                <article className='w-[50vw] grid gap-[5%]'>
                    <h3 className="subtitle flex items-center gap-[1%]"> <div className="  bg-[var(--bp)] w-[1.5vw] h-[1.5vw] rounded-full">frontend</div></h3>
                    <h3 className="subtitle flex items-center gap-[1%]"> <div className="  bg-[var(--bp)] w-[1.5vw] h-[1.5vw] rounded-full">weebtool</div></h3>
                    <div className=' pl-[5%] grid grid-cols-[repeat(auto-fill,_minmax(10%,_1fr))] gap-[2%] w-[85vw] '>

                    </div>
                </article>
            </section>
        </ScrollReveal>
      </>
    )
}

export default Skill