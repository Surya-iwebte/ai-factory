const { cancelOrder } = require('../handlers/cancelOrder');
const OrderService = require('../services/orderService');
const OrderValidation = require('../validators/orderValidation');
const ConfirmationService = require('../services/confirmationService');

jest.mock('../services/orderService');
jest.mock('../services/confirmationService');

describe('cancelOrder', () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    test('should cancel the order successfully', () => {
        const userId = 'user123';
        const orderId = 'order456';
        const mockTimestamp = new Date(Date.now() - 5 * 60 * 1000); // Mock as valid time

        OrderService.getOrderTimestamp.mockReturnValue(mockTimestamp);
        OrderValidation.isCancellationValid = jest.fn().mockReturnValue(true);

        const result = cancelOrder(userId, orderId);
        expect(OrderService.updateOrderStatus).toHaveBeenCalledWith(orderId, 'Canceled');
        expect(OrderService.logCancellation).toHaveBeenCalledWith(orderId, userId);
        expect(ConfirmationService.sendCancellationConfirmation).toHaveBeenCalledWith(userId, 'Your order has been successfully canceled.');
        expect(OrderService.getOrderTimestamp).toHaveBeenCalledWith(orderId);
        expect(result).toBeUndefined();
    });

    test('should reject late cancellation attempt', () => {
        const userId = 'user123';
        const orderId = 'order456';
        const mockTimestamp = new Date(Date.now() - 15 * 60 * 1000); // Mock as older than 10 minutes

        OrderService.getOrderTimestamp.mockReturnValue(mockTimestamp);
        OrderValidation.isCancellationValid = jest.fn().mockReturnValue(false);

        const result = cancelOrder(userId, orderId);
        expect(result).toBe('Cancellation period has expired.');
    });

    test('should send cancellation confirmation message', () => {
        const userId = 'user123';
        const orderId = 'order456';
        const mockTimestamp = new Date(Date.now() - 5 * 60 * 1000);

        OrderService.getOrderTimestamp.mockReturnValue(mockTimestamp);
        OrderValidation.isCancellationValid = jest.fn().mockReturnValue(true);

        const result = cancelOrder(userId, orderId);
        expect(OrderService.updateOrderStatus).toHaveBeenCalledWith(orderId, 'Canceled');
        expect(OrderService.logCancellation).toHaveBeenCalledWith(orderId, userId);
        expect(result).toBeUndefined();
    });
});