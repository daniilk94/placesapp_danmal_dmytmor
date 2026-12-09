import type { AuthMode } from '../interfaces';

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
        <header className="d-flex align-items-center gap-2 flex-shrink-0">
            {isAuthenticated ? (
                <>
                    <button className="btn btn-success" onClick={onAddPlace}>
                        Add Place
                    </button>

                    <button className="btn btn-danger" onClick={onLogout}>
                        Log Out
                    </button>
                </>
            ) : (
                <>
                    <button
                        className="btn btn-success"
                        onClick={() => onOpenAuth('Log In')}
                    >
                        Log In
                    </button>

                    <button
                        className="btn btn-info"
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
