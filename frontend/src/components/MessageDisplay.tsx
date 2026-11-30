import type { MessageDisplayProps } from '../interfaces';
import type { CSSProperties } from 'react';

const MessageDisplay = ({ message }: MessageDisplayProps) => {
    if (!message) {
        return null;
    }

    const messageStyle: CSSProperties = {
        padding: '10px',
        borderRadius: '6px',
        backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
        color: message.type === 'success' ? '#155724' : '#721c24',
        border: `1px solid ${message.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
    };

    return <div style={messageStyle}>{message.text}</div>;
};

export default MessageDisplay;
