const { Order } = require('./models');

(async () => {
  try {
    const order = await Order.findByPk(6);
    if (!order) {
      console.log('Order #6 not found');
      process.exit(1);
    }
    console.log('Before:', { status: order.status, paymentStatus: order.paymentStatus });
    order.paymentStatus = 'paid';
    order.status = 'Chờ xác nhận';
    order.paidAt = new Date();
    await order.save();
    console.log('After:', { status: order.status, paymentStatus: order.paymentStatus });
    console.log('✅ Order #6 updated successfully!');
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
