import type { ThemeType } from '../types';

interface ThemedButtonProps {
  theme: ThemeType;
  onClick?: () => void;
  children?: React.ReactNode;
}

const ThemedButton = ({ theme, onClick, children }: ThemedButtonProps) => {
  const styles: React.CSSProperties = {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 500,
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    backgroundColor: theme === 'light' ? '#08060d' : '#f4f3ec',
    color: theme === 'light' ? '#fff' : '#08060d',
    transition: 'all 0.2s ease',
  };

  return (
    <button style={styles} onClick={onClick}>
      {children}
    </button>
  );
};

ThemedButton.displayName = 'ThemedButton';

export default ThemedButton;
