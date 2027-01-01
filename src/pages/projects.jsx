import CardProject from '../components/projects/cardProject';
import ScrollReveal from '../functions/ScrollReveal.jsx';
import list from "../data/projects.json";

function Projects() {
    return (
      <> 
        <ScrollReveal>
          <section className="mb-[15%] mt-[10%] max-w-[85vw] w-full  grid gap-[3%] font-bold">
              <article className="grid h-[100%]">
                {
                  list.projects.map((item) => (
                    <CardProject key={item.id} text={item.description} title={item.name} img={item.images[0]} linkGit={item.link} arrayLeng={item.technologies}></CardProject>
                  ))
                }
              </article>
          </section>
        </ScrollReveal>
      </>
    )
}

export default Projects
