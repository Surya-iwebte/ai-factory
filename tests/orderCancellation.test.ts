import { strict as assert } from 'node:assert';
import OrderComponent from '../path/to/orderComponent';

const GRACE_PERIOD_MS = 7200000; // 2 hours

const testCancelOrderWithinGracePeriod = async () => {
  const orderCreatedAt = new Date(Date.now() - 1000000).toISOString(); // Within grace period
  const order = new OrderComponent({ orderStatus: 'Pending', orderId: 'order_1', customerId: 'customer@example.com', refundAmount: 100, createdAt: orderCreatedAt });
  await order.cancelOrder('order_1');
  assert.strictEqual(order.currentOrderStatus, 'Cancelled');
};

const testAttemptCancelAfterGracePeriod = async () => {
  const orderCreatedAt = new Date(Date.now() - (GRACE_PERIOD_MS + 1000)).toISOString(); // After grace period
  const order = new OrderComponent({ orderStatus: 'Pending', orderId: 'order_1', customerId: 'customer@example.com', refundAmount: 100, createdAt: orderCreatedAt });
  try {
    await order.cancelOrder('order_1');
  } catch (error) {
    assert.strictEqual(error.message, 'Cancellation period has expired.');
  }
};

const runTests = async () => {
  await testCancelOrderWithinGracePeriod();
  await testAttemptCancelAfterGracePeriod();
};

runTests();