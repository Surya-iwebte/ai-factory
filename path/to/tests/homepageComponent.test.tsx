import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { CancellationConfirmation } from '../confirmationComponent';
import { OrderCancellationHandler } from '../orderComponent';

jest.mock('../orderComponent');

describe('Cancellation Flow', () => {
    it('should cancel successfully within 5 minutes', async () => {
        const orderId = '123';
        const onConfirmation = jest.fn();
        const cancellationHandler = new OrderCancellationHandler(Date.now());

        (cancellationHandler.cancelOrder as jest.Mock).mockResolvedValueOnce(undefined);
        const { getByText } = render(<CancellationConfirmation orderId={orderId} onConfirmation={onConfirmation} />);

        fireEvent.click(getByText('Confirm Cancellation'));
        await new Promise(setImmediate);
        expect(onConfirmation).toHaveBeenCalledWith(orderId);
    });

    it('should handle cancellation attempts after 5 minutes', async () => {
        const orderId = '123';
        const onConfirmation = jest.fn();
        const cancellationHandler = new OrderCancellationHandler(Date.now());

        jest.advanceTimersByTime(301000); // Move time forward by 5 minutes + 1 second
        (cancellationHandler.cancelOrder as jest.Mock).mockRejectedValueOnce(new Error('Cancellation period has expired.'));
        const { getByText } = render(<CancellationConfirmation orderId={orderId} onConfirmation={onConfirmation} />);

        fireEvent.click(getByText('Confirm Cancellation'));
        await new Promise(setImmediate);
        expect(onConfirmation).not.toHaveBeenCalled();
    });
});
