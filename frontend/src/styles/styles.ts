import type { CSSProperties } from 'react';

// for search
export const searchWrapperStyle: CSSProperties = {
    position: 'absolute',
    top: '12px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'min(400px, calc(100% - 24px))',
    zIndex: 1001,
};

export const searchContainerStyle: CSSProperties = {
    display: 'flex',
    gap: '6px',
    padding: '6px',
    width: '100%',
    boxSizing: 'border-box',
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(6px)',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
};

export const searchInputStyle: CSSProperties = {
    flex: 1,
    minWidth: 0,
    padding: '8px',
    border: 'none',
    outline: 'none',
    background: 'transparent',
};

export const searchButtonStyle: CSSProperties = {
    padding: '8px 12px',
    border: '1px solid #333',
    borderRadius: '7px',
    cursor: 'pointer',
};

export const searchResultItemStyle: CSSProperties = {
    padding: '10px',
    cursor: 'pointer',
    borderBottom: '1px solid #eee',
};

//for a header
export const headerButtonStyle: React.CSSProperties = {
    padding: '5px',
    width: '100px',
    border: '1px solid #333',
    borderRadius: '7px',
    cursor: 'pointer',
};

//for a list of places
export const listStyle: CSSProperties = {
    width: '30%',
    minWidth: '250px',
    height: '100%',
    overflowY: 'auto',
    margin: 0,
    padding: '16px',
    boxSizing: 'border-box',
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
};

// add place
export const contentStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    backgroundColor: 'white',
    padding: '20px',
    boxSizing: 'border-box',
    width: '30%',
    minWidth: '250px',
    height: '100%',
    overflowY: 'auto',
};

export const inputStyle: CSSProperties = {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
};

export const addPlaceButtonStyle: CSSProperties = {
    padding: '10px',
    borderRadius: '6px',
    cursor: 'pointer',
};

export const listElementStyle: CSSProperties = {
    width: '100%',
    minHeight: '48px',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    textAlign: 'center',
    cursor: 'pointer',
};
