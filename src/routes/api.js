import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { clubController } from '../controllers/clubController.js';
import { shopController } from '../controllers/shopController.js';
import { requireAdmin, verifyToken } from '../middleware/auth.js';

const router = Router();

// --- Auth Routes ---
router.post('/auth/login', authController.login);
router.post('/auth/register', authController.register);
router.get('/auth/me', verifyToken, authController.me);

// --- Club Players ---
router.get('/players', clubController.getPlayers);
router.get('/players/:id', clubController.getPlayerById);
router.post('/players', requireAdmin, clubController.createPlayer);
router.put('/players/:id', requireAdmin, clubController.updatePlayer);
router.delete('/players/:id', requireAdmin, clubController.deletePlayer);

// --- Fixtures & Results ---
router.get('/fixtures', clubController.getFixtures);
router.post('/fixtures', requireAdmin, clubController.createFixture);
router.put('/fixtures/:id', requireAdmin, clubController.updateFixture);
router.delete('/fixtures/:id', requireAdmin, clubController.deleteFixture);

// --- Standings ---
router.get('/standings', clubController.getStandings);
router.put('/standings', requireAdmin, clubController.updateStandings);

// --- News ---
router.get('/news', clubController.getNews);
router.get('/news/:slug', clubController.getNewsBySlug);
router.post('/news', requireAdmin, clubController.createNews);
router.delete('/news/:id', requireAdmin, clubController.deleteNews);

// --- Gallery ---
router.get('/gallery', clubController.getGallery);
router.post('/gallery', requireAdmin, clubController.createGalleryItem);
router.delete('/gallery/:id', requireAdmin, clubController.deleteGalleryItem);

// --- Supporters ---
router.post('/supporters', clubController.registerSupporter);
router.get('/supporters', requireAdmin, clubController.getSupporters);

// --- Contact Form ---
router.post('/contact', clubController.submitContact);
router.get('/contact', requireAdmin, clubController.getContacts);

// --- Fan Voting ---
router.post('/votes', clubController.submitVote);
router.get('/votes', clubController.getVotes);

// --- Admin Stats ---
router.get('/admin/stats', requireAdmin, clubController.getStats);

// --- Shop Products ---
router.get('/products', shopController.getProducts);
router.get('/products/:id', shopController.getProductById);
router.post('/products', requireAdmin, shopController.createProduct);
router.put('/products/:id', requireAdmin, shopController.updateProduct);
router.delete('/products/:id', requireAdmin, shopController.deleteProduct);

// --- Orders & Checkout ---
router.post('/orders', shopController.createOrder);
router.get('/orders', requireAdmin, shopController.getOrders);
router.put('/orders/:id', requireAdmin, shopController.updateOrderStatus);

// --- Payments (M-Pesa) ---
router.post('/payments/mpesa/stkpush', shopController.initiateMpesaPayment);
router.post('/payments/mpesa/confirm', shopController.confirmPayment);

export default router;
