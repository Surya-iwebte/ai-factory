import { strict as assert } from 'node:assert';
import { createSandbox } from 'sinon';
import OrderComponent from '../path/to/orderComponent';
import { updateOrderStatus } from '../path/to/orderService';
import { sendEmail } from '../path/to/emailService';
import { CancellationNotification } from '../path/to/emailService';
import { test } from 'node:test';

const sandbox = createSandbox();
const mockUpdateOrderStatus = sandbox.stub(updateOrderStatus);
const mockSendEmail = sandbox.stub(sendEmail);
const mockSendCancellationNotification = sandbox.stub(CancellationNotification.prototype, 'sendCancellationNotification');

const orderId = '12345';
const customerId = 'customer@example.com';
const refundAmount = 50;

const createOrderComponent = (orderStatus, orderPlacementTime) => {
  return shallow(
    <OrderComponent
      orderStatus={orderStatus}
      orderId={orderId}
      customerId={customerId}
      refundAmount={refundAmount}
      orderPlacementTime={orderPlacementTime}
    />
  );
};

// AC1: Successful cancellation within 5 minutes
sandbox.test('Cancellation within 5 minute window should succeed', async () => {
  const orderPlacementTime = new Date(Date.now() - 200000); // 3 minutes 20 seconds ago
  const wrapper = createOrderComponent('Pending', orderPlacementTime);
  await wrapper.instance().handleConfirmationClose();
  assert.ok(mockUpdateOrderStatus.calledOnce);
  assert.ok(mockSendCancellationNotification.calledOnce);
  assert.ok(mockSendEmail.calledOnce);
});

// AC2: Failure of cancellation after 5 minutes
sandbox.test('Cancellation after 5 minute window should fail', async () => {
  const orderPlacementTime = new Date(Date.now() - 400000); // 6 minutes 40 seconds ago
  const wrapper = createOrderComponent('Pending', orderPlacementTime);
  await assert.rejects(wrapper.instance().handleConfirmationClose(), {
    message: 'Cancellation window has expired.'
  });
  // Checking status after catching error
  assert.equal(wrapper.instance().state.currentOrderStatus, 'Pending');
  assert.ok(mockUpdateOrderStatus.notCalled);
  assert.ok(mockSendCancellationNotification.notCalled);
  assert.ok(mockSendEmail.notCalled);
});

// AC3: Successful notification sent upon cancellation
sandbox.test('Successful notification should be sent upon cancellation', async () => {
  const orderPlacementTime = new Date(Date.now() - 200000); // Within 5 minutes
  const wrapper = createOrderComponent('Pending', orderPlacementTime);
  await wrapper.instance().handleConfirmationClose();
  assert.ok(mockSendCancellationNotification.calledOnce);
  // Additional assertion to verify notification sent
  assert.ok(mockSendCancellationNotification.calledWith(customerId, orderId));
});

sandbox.restore();