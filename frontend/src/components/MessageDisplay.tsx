import type { MessageDisplayProps } from '../interfaces';

const MessageDisplay = ({ message }: MessageDisplayProps) => {
    if (!message) {
        return null;
    }

    const alertClass =
        message.type === 'success'
            ? 'alert alert-success'
            : 'alert alert-danger';

    return (
        <div className={alertClass} role="alert">
            {message.text}
        </div>
    );
};

export default MessageDisplay;
