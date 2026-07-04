import PrintButton from './PrintButton';
import Icon from './Icon';

const ThemeToggle = ({ theme, onThemeToggle, onLanguageToggle }) => {
  return (
    <div className="theme-language-toggles">
      <button 
        onClick={onThemeToggle}
        className="theme-toggle-button"
      >
        <Icon name={theme === 'dark' ? 'Moon' : 'Sun'} size="md" />
      </button>
      <button 
        onClick={onLanguageToggle}
        className="theme-toggle-button"
      >
        <Icon name="Globe" size="md" />
      </button>
      <PrintButton />
    </div>
  );
};

export default ThemeToggle;
