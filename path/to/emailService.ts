export const sendCancellationEmail = async (userEmail: string, orderId: string): Promise<void> => {
  if (!userEmail || !orderId) {
    throw new Error('Invalid user email or order ID');
  }
  const emailContent = `Your order ${orderId} has been cancelled.`;
  // Logic to send email (pseudo-code)
  await emailService.send({ to: userEmail, subject: 'Order Cancellation', body: emailContent });
};
