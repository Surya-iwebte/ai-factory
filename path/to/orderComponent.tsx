import React from 'react';
import ConfirmationPrompt from './confirmationComponent';
import { updateOrderStatus } from './orderService';
import { sendCancellationEmail } from './emailService';

interface OrderComponentProps {
  orderStatus: string;
  orderId: string;
  customerId: string;
  refundAmount: number;
  createdAt: string;
}

const GRACE_PERIOD_MS = 7200000; // 2 hours

const OrderComponent: React.FC<OrderComponentProps> = ({ orderStatus, orderId, customerId, refundAmount, createdAt }) => {
  const [showPrompt, setShowPrompt] = React.useState(false);
  const [currentOrderStatus, setCurrentOrderStatus] = React.useState(orderStatus);

  const cancelOrder = async (orderId: string): Promise<void> => {
    const orderCreatedAt = new Date(createdAt);
    const now = new Date();
    if (now.getTime() - orderCreatedAt.getTime() > GRACE_PERIOD_MS) {
      throw new Error('Cancellation period has expired.');
    }
    await updateOrderStatus(orderId, 'Cancelled');
    await sendCancellationEmail(customerId, orderId);
    // New logic for confirmation message
    console.log('Your order has been successfully cancelled.');
    setCurrentOrderStatus('Cancelled');
  };

  const handleCancelClick = () => {
    setShowPrompt(true);
  };

  const handleConfirmationClose = async () => {
    setShowPrompt(false);
    if (currentOrderStatus === 'Pending') {
      await cancelOrder(orderId);
    }
  };

  return (
    <div>
      {currentOrderStatus === 'Pending' && <button onClick={handleCancelClick}>Cancel Order</button>}
      {showPrompt && <ConfirmationPrompt orderId={orderId} customerId={customerId} refundAmount={refundAmount} onClose={handleConfirmationClose} />}
    </div>
  );
};

export default OrderComponent;