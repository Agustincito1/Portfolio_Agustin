import ScrollReveal from '../functions/ScrollReveal.jsx';
import Linki from './header/link.jsx';

const navItems = [
  { id: 0, name: 'About me', icon: 'public/pageImgs/user.svg', alt: 'User' },
  { id: 1, name: 'Skills', icon: 'public/pageImgs/brain.svg', alt: 'Skills' },
  { id: 2, name: 'Projects', icon: 'public/pageImgs/briefcase-business.svg', alt: 'Projects' },
  { id: 3, name: 'Others', icon: 'public/pageImgs/folder-kanban.svg', alt: 'Others' },
];

function Header({ seccionActiva, onSelectSection }) {
  return (
    <>
      <div id="Agustin" className="spacer h-[10vw]" />

      <header className="fixed left-0 top-0 z-[100] box-border h-full w-[20vw] bg-[var(--back)] p-[2%] text-[var(--offtext)] linkText">
        <ScrollReveal>
          <nav className="grid h-full w-full gap-[5%]" id="nav">
            <h2 className="text-center font-bold text-[var(--subtext)]">PortFolio</h2>
            <hr className="border-[var(--subtext)]" />
            <ul className="grid h-full w-full content-between linkText underline-offset-[30%]">
              {navItems.map((item) => (
                <li key={item.id} className="flex w-full items-center gap-3">
                  <img src={item.icon} alt={item.alt} />
                  <Linki
                    id={item.id}
                    name={item.name}
                    onSelectSection={onSelectSection}
                    isActive={seccionActiva === item.id}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </ScrollReveal>
      </header>
    </>
  );
}

export default Header;