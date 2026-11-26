import Icon from '../common/Icon';
import Logo from './Logo';
import useTheme from '../../hooks/useTheme';

// Top bar. On mobile it holds the menu button and brand; it always has the theme toggle.
export default function Header({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="topbar">
      <button type="button" className="icon-btn topbar__menu" onClick={onMenuClick} aria-label="Open navigation menu">
        <Icon name="menu" size={22} />
      </button>
      <div className="topbar__brand">
        <Logo size={28} />
        <strong>Tiffin Trail</strong>
      </div>
      <div className="topbar__spacer" />
      <button type="button" className="icon-btn theme-toggle" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
      </button>
    </header>
  );
}
