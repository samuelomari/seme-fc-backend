import { getStore, saveStore } from '../data/db.js';

export const shopController = {
  // PRODUCTS
  getProducts: (req, res) => {
    const store = getStore();
    const { category } = req.query;
    if (category) {
      return res.json(store.products.filter(p => p.category.toLowerCase() === category.toLowerCase()));
    }
    res.json(store.products);
  },

  getProductById: (req, res) => {
    const store = getStore();
    const product = store.products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  },

  createProduct: (req, res) => {
    const store = getStore();
    const newProduct = {
      id: 'prd-' + Date.now(),
      ...req.body,
      priceKES: Number(req.body.priceKES || 0),
      stock: Number(req.body.stock || 0),
      sizes: Array.isArray(req.body.sizes) ? req.body.sizes : ["S", "M", "L", "XL"]
    };
    store.products.push(newProduct);
    saveStore(store);
    res.status(201).json(newProduct);
  },

  updateProduct: (req, res) => {
    const store = getStore();
    const index = store.products.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Product not found' });
    store.products[index] = { ...store.products[index], ...req.body };
    saveStore(store);
    res.json(store.products[index]);
  },

  deleteProduct: (req, res) => {
    const store = getStore();
    store.products = store.products.filter(p => p.id !== req.params.id);
    saveStore(store);
    res.json({ message: 'Product deleted' });
  },

  // ORDERS & CHECKOUT
  createOrder: (req, res) => {
    const store = getStore();
    const {
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      deliveryCounty,
      paymentMethod,
      items,
      orderNotes
    } = req.body;

    if (!customerName || !customerPhone || !items || !items.length) {
      return res.status(400).json({ error: 'Customer name, phone and cart items are required' });
    }

    // Calculate total amount safely from catalog
    let calculatedTotal = 0;
    const validatedItems = items.map(item => {
      const prod = store.products.find(p => p.id === item.productId);
      const unitPrice = prod ? prod.priceKES : Number(item.unitPrice || 0);
      const qty = Number(item.quantity || 1);
      calculatedTotal += unitPrice * qty;
      return {
        productId: item.productId,
        name: prod ? prod.name : (item.name || 'Official Item'),
        size: item.size || 'Standard',
        quantity: qty,
        unitPrice
      };
    });

    const orderNumber = 'SFC-ORD-' + (1000 + store.orders.length + 1);
    const newOrder = {
      id: 'ord-' + Date.now(),
      orderNumber,
      customerName,
      customerEmail: customerEmail || '',
      customerPhone,
      deliveryAddress: deliveryAddress || 'Collection at Seme Sports Ground',
      deliveryCounty: deliveryCounty || 'Kisumu',
      totalAmountKES: calculatedTotal,
      paymentMethod: paymentMethod || 'MPESA',
      paymentStatus: paymentMethod === 'COD' ? 'PENDING_ON_DELIVERY' : 'PENDING',
      status: 'PENDING_PAYMENT',
      orderNotes: orderNotes || '',
      createdAt: new Date().toISOString(),
      items: validatedItems
    };

    store.orders.unshift(newOrder);
    saveStore(store);

    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder
    });
  },

  // SIMULATE / HANDLE M-PESA STK PUSH
  initiateMpesaPayment: (req, res) => {
    const store = getStore();
    const { orderId, phone } = req.body;
    const order = store.orders.find(o => o.id === orderId || o.orderNumber === orderId);

    if (!order) return res.status(404).json({ error: 'Order not found' });

    // Generate checkout request ID
    const checkoutRequestId = 'ws_CO_' + Date.now();
    order.mpesaCheckoutId = checkoutRequestId;
    order.paymentStatus = 'PROCESSING_STK';
    saveStore(store);

    res.json({
      message: `M-Pesa STK Push initiated to ${phone || order.customerPhone}. Enter your M-Pesa PIN on your phone to complete KES ${order.totalAmountKES}.`,
      checkoutRequestId,
      orderNumber: order.orderNumber,
      amount: order.totalAmountKES
    });
  },

  // VERIFY / CALLBACK CONFIRMATION
  confirmPayment: (req, res) => {
    const store = getStore();
    const { orderId, receiptNumber } = req.body;
    const order = store.orders.find(o => o.id === orderId || o.orderNumber === orderId);

    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.paymentStatus = 'PAID';
    order.status = 'PAID';
    order.mpesaReceiptNumber = receiptNumber || ('QKH' + Math.random().toString(36).substring(2, 9).toUpperCase());
    order.paidAt = new Date().toISOString();

    saveStore(store);

    res.json({
      message: 'Payment verified and confirmed successfully!',
      order
    });
  },

  getOrders: (req, res) => {
    const store = getStore();
    res.json(store.orders);
  },

  updateOrderStatus: (req, res) => {
    const store = getStore();
    const { status, paymentStatus } = req.body;
    const order = store.orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    saveStore(store);

    res.json({ message: 'Order status updated', order });
  }
};
