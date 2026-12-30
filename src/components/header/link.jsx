import PropTypes from 'prop-types';

function Linki({ id, name, onSelectSection, isActive = false }) {
  return (
    <a
      href={`#section-${id}`}
      aria-current={isActive ? 'page' : undefined}
      onClick={(e) => {
        e.preventDefault();
        onSelectSection?.(id);
      }}
      className={`linked block transition delay-20 duration-200 ease-in-out ${
        isActive ? 'active' : ''
      }`}
    >
      {name}
    </a>
  );
}

Linki.propTypes = {
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  name: PropTypes.string.isRequired,
  onSelectSection: PropTypes.func.isRequired,
  isActive: PropTypes.bool,
};

export default Linki;