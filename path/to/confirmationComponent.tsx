import React from 'react';
import { OrderCancellationHandler } from './orderComponent';

interface CancellationConfirmationProps {
    orderId: string;
    onConfirmation: (orderId: string) => void;
}

export const CancellationConfirmation: React.FC<CancellationConfirmationProps> = ({ orderId, onConfirmation }) => {
    const cancellationHandler = new OrderCancellationHandler(Date.now());

    const handleCancel = async () => {
        try {
            await cancellationHandler.cancelOrder(orderId);
            onConfirmation(orderId);
        } catch (error) {
            console.error('Cancellation failed:', error);
            alert('Cancellation failed. Please try again later.');
        }
    };

    return <button onClick={handleCancel}>Confirm Cancellation</button>;
};
