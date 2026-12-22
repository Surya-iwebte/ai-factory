export const sendEmail = async (customerId: string, orderId: string, refundAmount: number): Promise<void> => {
  if (!customerId || !orderId) {
    throw new Error('Invalid customerId or orderId');
  }
  const emailContent = `Your order ${orderId} has been cancelled. Refund Amount: ${refundAmount}`;
  // Logic to send email (pseudo-code)
  await emailService.send({ to: customerId, subject: 'Order Cancellation', body: emailContent });
};

class CancellationNotification {
  async sendCancellationNotification(customerEmail: string, orderId: string): Promise<void> {
    const emailContent = `Your order ${orderId} has been successfully cancelled.`;
    // Logic to send email
    await emailService.send({ to: customerEmail, subject: 'Order Cancellation Confirmation', body: emailContent });
  }
}

export { CancellationNotification };