import React, { useState } from 'react';

const Toast = ({ message, type, onClose }) => {
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsClosing(true);
        setTimeout(() => {
            onClose();
        }, 300);
    };

    const bgColor = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };

    const icon = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };

    return (
        <>
            {/* Backdrop */}
            <div 
                className={`alert-backdrop ${isClosing ? 'closing' : ''}`}
                onClick={handleClose}
                role="presentation"
            />
            
            {/* Alert Modal */}
            <div className={`alert-modal ${isClosing ? 'closing' : ''}`}>
                <div className="alert-icon-container">
                    <div className="alert-icon" style={{ color: bgColor[type] || bgColor.info }}>
                        {icon[type]}
                    </div>
                </div>
                
                <div className="alert-content">
                    <h2 className="alert-title">
                        {type === 'success' && 'Başarılı'}
                        {type === 'error' && 'Hata'}
                        {type === 'info' && 'Bilgi'}
                        {type === 'warning' && 'Uyarı'}
                    </h2>
                    <p className="alert-message">{message}</p>
                </div>

                <button 
                    type="button"
                    className="alert-button"
                    onClick={handleClose}
                    style={{ borderColor: bgColor[type] || bgColor.info }}
                >
                    Tamam
                </button>
            </div>
        </>
    );
};

export default Toast;
