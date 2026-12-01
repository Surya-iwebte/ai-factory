const OrderService = require('../services/orderService');
const ConfirmationService = require('../services/confirmationService');
const OrderValidation = require('../validators/orderValidation');

function cancelOrder(userId, orderId) {
    // Retrieve order's timestamp from the database
    const orderPlacementTime = OrderService.getOrderTimestamp(orderId); // Fetch from DB based on orderId

    if (OrderValidation.isCancellationValid(orderPlacementTime)) {
        OrderService.updateOrderStatus(orderId, 'Canceled');
        OrderService.logCancellation(orderId, userId);
        ConfirmationService.sendCancellationConfirmation(userId, 'Your order has been successfully canceled.');
    } else {
        return 'Cancellation period has expired.';
    }
}

module.exports = { cancelOrder };