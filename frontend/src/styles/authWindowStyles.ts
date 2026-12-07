import type { CSSProperties } from 'react';

export const modalStyle: CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

export const contentStyle: CSSProperties = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    backgroundColor: 'white',
    padding: '35px 30px 30px',
    borderRadius: '12px',
    width: '350px',
    boxSizing: 'border-box',
};

export const closeButtonStyle: CSSProperties = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '20px',
};

export const inputStyle: CSSProperties = {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
};

export const buttonStyle: CSSProperties = {
    padding: '10px',
    borderRadius: '6px',
    cursor: 'pointer',
};