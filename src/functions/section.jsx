import { useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";

const SectionLinked = ({ active, id, children }) => {
  const [isVisible, setVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true); 
        } else {
          setVisible(false); 
        }

      },
      {
        threshold: 0.2,
      }
    );

    const currentElement = elementRef.current;

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      
      }
    };
  }, []);

  useEffect(() => {
    const divs = document.querySelectorAll('.linked');
    divs.forEach((div) => {
      divs.forEach((otherDiv) => {
        otherDiv.classList.remove('hoverLink');
        otherDiv.classList.remove('selectedLinked');
      });
      div.classList.add('hoverLink');
    });

    if (isVisible) {
      const activeElement = document.querySelector(`a[name="${active}"]`);
      if (activeElement) {
        activeElement.classList.add("selectedLinked");
      }
    }
  }, [active, isVisible]);


  return (
    <div className="" id={id} ref={elementRef}>
      {children}
    </div>
  );
};


SectionLinked.propTypes = {
  active: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default SectionLinked;
