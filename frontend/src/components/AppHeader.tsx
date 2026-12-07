
import type { AuthMode } from '../interfaces';

import { headerButtonStyle } from '../styles/styles';

interface Props {
    isAuthenticated: boolean;
    onAddPlace: () => void;
    onOpenAuth: (mode: AuthMode) => void;
    onLogout: () => void;
}


const AppHeader = ({
    isAuthenticated,
    onAddPlace,
    onOpenAuth,
    onLogout,
}: Props) => {
    return (
        <header style={{
            position: 'absolute',
            top: '20px',
            right: '10px',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
        }}>
            {isAuthenticated ? (
                <>
                    <button style={headerButtonStyle} onClick={onAddPlace}>
                        Add Place
                    </button>

                    <button style={headerButtonStyle}>
                        Profile
                    </button>

                    <button style={headerButtonStyle} onClick={onLogout}>
                        Log Out
                    </button>
                </>
            ) : (
                <>
                    <button
                        style={headerButtonStyle}
                        onClick={() => onOpenAuth('Log In')}
                    >
                        Log In
                    </button>

                    <button
                        style={headerButtonStyle}
                        onClick={() => onOpenAuth('Sign Up')}
                    >
                        Sign Up
                    </button>
                </>
            )}
        </header>
    );
};

export default AppHeader;
