import React from 'react';
import ConfirmationPrompt from './confirmationComponent';
import { updateOrderStatus } from './orderService';
import { sendEmail } from './emailService';
import { CancellationNotification } from './emailService';

interface OrderComponentProps {
  orderStatus: string;
  orderId: string;
  customerId: string;
  refundAmount: number;
  orderPlacementTime: Date;
}

class OrderCancellationTimer {
  checkCancellationWindow(orderPlacementTime: Date): boolean {
    const currentTime = new Date();
    const timeDiff = (currentTime.getTime() - orderPlacementTime.getTime()) / 1000;
    return timeDiff <= 300; // 5 minutes in seconds
  }
}

class OrderCancellationHandler {
  private orderCancellationTimer: OrderCancellationTimer;

  constructor() {
    this.orderCancellationTimer = new OrderCancellationTimer();
  }

  async cancelOrder(orderId: string, orderPlacementTime: Date): Promise<void> {
    if (!this.orderCancellationTimer.checkCancellationWindow(orderPlacementTime)) {
      throw new Error('Cancellation window has expired.');
    }
    await updateOrderStatus(orderId, 'Cancelled');
  }
}

const OrderComponent: React.FC<OrderComponentProps> = ({ orderStatus, orderId, customerId, refundAmount, orderPlacementTime }) => {
  const [showPrompt, setShowPrompt] = React.useState(false);
  const [currentOrderStatus, setCurrentOrderStatus] = React.useState(orderStatus);
  const orderCancellationHandler = new OrderCancellationHandler();
  const cancellationNotification = new CancellationNotification();

  const handleCancelClick = () => {
    setShowPrompt(true);
  };

  const handleConfirmationClose = async () => {
    setShowPrompt(false);
    if (currentOrderStatus === 'Pending') {
      try {
        await orderCancellationHandler.cancelOrder(orderId, orderPlacementTime);
        setCurrentOrderStatus('Cancelled');
        await cancellationNotification.sendCancellationNotification(customerId, orderId);
        await sendEmail(customerId, orderId, refundAmount);
      } catch (error) {
        console.error(error.message);
      }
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