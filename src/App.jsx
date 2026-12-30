import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' 
import { useState } from 'react';
import './style/index.css';
import Footer from './components/footer.jsx'
import Header from './components/header.jsx'
import Aboutme from './pages/aboutme.jsx';
import Projects from './pages/projects.jsx';
import Skill from './pages/skills.jsx';
import Others from './pages/others.jsx';
import ScrollReveal from './functions/ScrollReveal.jsx';

const App = () => {
  const [seccionActiva, setSeccionActiva] = useState(0);

  const SECCIONES = {
    0: { id: 'Aboutme', Component: Aboutme },
    1: { id: 'Skills', Component: Skill },
    2: { id: 'Projects', Component: Projects },
    3: { id: 'Others', Component: Others },
  };

  const handleSelectSection = (id) => {
    const numero = Number(id);
    if (SECCIONES[numero]) {
      setSeccionActiva(numero);
    }
  };

  const { id, Component } = SECCIONES[seccionActiva] ?? SECCIONES[0];
  
  return (
   <>
      <Header
        seccionActiva={seccionActiva}
        onSelectSection={handleSelectSection}
      />

    
      <main>
        <section id={id}>
          <Component />
        </section>
      </main>

        
    </>
  
  );
};
   

export default App;

