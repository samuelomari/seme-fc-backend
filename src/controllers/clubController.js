import { getStore, saveStore } from '../data/db.js';

export const clubController = {
  // PLAYERS
  getPlayers: (req, res) => {
    const store = getStore();
    res.json(store.players);
  },

  getPlayerById: (req, res) => {
    const store = getStore();
    const player = store.players.find(p => p.id === req.params.id);
    if (!player) return res.status(404).json({ error: 'Player not found' });
    res.json(player);
  },

  createPlayer: (req, res) => {
    const store = getStore();
    const newPlayer = {
      id: 'ply-' + Date.now(),
      ...req.body,
      appearances: Number(req.body.appearances || 0),
      goals: Number(req.body.goals || 0),
      assists: Number(req.body.assists || 0),
      yellowCards: Number(req.body.yellowCards || 0),
      redCards: Number(req.body.redCards || 0),
      isActive: req.body.isActive !== undefined ? req.body.isActive : true
    };
    store.players.push(newPlayer);
    saveStore(store);
    res.status(201).json(newPlayer);
  },

  updatePlayer: (req, res) => {
    const store = getStore();
    const index = store.players.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Player not found' });
    store.players[index] = { ...store.players[index], ...req.body };
    saveStore(store);
    res.json(store.players[index]);
  },

  deletePlayer: (req, res) => {
    const store = getStore();
    store.players = store.players.filter(p => p.id !== req.params.id);
    saveStore(store);
    res.json({ message: 'Player removed successfully' });
  },

  // FIXTURES & RESULTS
  getFixtures: (req, res) => {
    const store = getStore();
    res.json(store.fixtures);
  },

  createFixture: (req, res) => {
    const store = getStore();
    const newFixture = {
      id: 'fix-' + Date.now(),
      ...req.body,
      status: req.body.status || 'UPCOMING'
    };
    store.fixtures.push(newFixture);
    saveStore(store);
    res.status(201).json(newFixture);
  },

  updateFixture: (req, res) => {
    const store = getStore();
    const index = store.fixtures.findIndex(f => f.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Fixture not found' });
    store.fixtures[index] = { ...store.fixtures[index], ...req.body };
    saveStore(store);
    res.json(store.fixtures[index]);
  },

  deleteFixture: (req, res) => {
    const store = getStore();
    store.fixtures = store.fixtures.filter(f => f.id !== req.params.id);
    saveStore(store);
    res.json({ message: 'Fixture deleted' });
  },

  // STANDINGS
  getStandings: (req, res) => {
    const store = getStore();
    // Sort by points desc then GD desc
    const sorted = [...store.standings].sort((a, b) => b.points - a.points || b.goalDiff - a.goalDiff);
    res.json(sorted);
  },

  updateStandings: (req, res) => {
    const store = getStore();
    if (Array.isArray(req.body)) {
      store.standings = req.body;
      saveStore(store);
      return res.json(store.standings);
    }
    res.status(400).json({ error: 'Array of standings required' });
  },

  // NEWS
  getNews: (req, res) => {
    const store = getStore();
    res.json(store.news);
  },

  getNewsBySlug: (req, res) => {
    const store = getStore();
    const article = store.news.find(n => n.slug === req.params.slug || n.id === req.params.slug);
    if (!article) return res.status(404).json({ error: 'News article not found' });
    res.json(article);
  },

  createNews: (req, res) => {
    const store = getStore();
    const slug = (req.body.title || 'news')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') + '-' + Date.now().toString().slice(-4);
    
    const newArticle = {
      id: 'nws-' + Date.now(),
      slug,
      ...req.body,
      isPublished: true,
      publishedAt: new Date().toISOString()
    };
    store.news.unshift(newArticle);
    saveStore(store);
    res.status(201).json(newArticle);
  },

  deleteNews: (req, res) => {
    const store = getStore();
    store.news = store.news.filter(n => n.id !== req.params.id);
    saveStore(store);
    res.json({ message: 'Article deleted' });
  },

  // GALLERY
  getGallery: (req, res) => {
    const store = getStore();
    res.json(store.gallery);
  },

  createGalleryItem: (req, res) => {
    const store = getStore();
    const newItem = {
      id: 'gal-' + Date.now(),
      ...req.body
    };
    store.gallery.unshift(newItem);
    saveStore(store);
    res.status(201).json(newItem);
  },

  deleteGalleryItem: (req, res) => {
    const store = getStore();
    store.gallery = store.gallery.filter(g => g.id !== req.params.id);
    saveStore(store);
    res.json({ message: 'Gallery item removed' });
  },

  // SUPPORTERS & MEMBERSHIP
  registerSupporter: (req, res) => {
    const store = getStore();
    const { name, email, phone, county } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email and phone number are required' });
    }

    const existing = store.supporters.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(200).json({ 
        message: 'Already registered as a member', 
        supporter: existing 
      });
    }

    const count = store.supporters.length + 1;
    const membershipNumber = `SFC-2026-${String(count).padStart(4, '0')}`;
    const newSupporter = {
      id: 'sup-' + Date.now(),
      membershipNumber,
      name,
      email,
      phone,
      county: county || 'Kisumu',
      joinedDate: new Date().toISOString()
    };

    store.supporters.push(newSupporter);
    saveStore(store);
    res.status(201).json({ message: 'Membership registered successfully!', supporter: newSupporter });
  },

  getSupporters: (req, res) => {
    const store = getStore();
    res.json(store.supporters);
  },

  // CONTACT & ENQUIRIES
  submitContact: (req, res) => {
    const store = getStore();
    const { name, email, subject, message, type } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required' });
    }

    const newContact = {
      id: 'cnt-' + Date.now(),
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
      type: type || 'General',
      createdAt: new Date().toISOString()
    };

    store.contacts.unshift(newContact);
    saveStore(store);
    res.status(201).json({ message: 'Message received. We will get back to you shortly!', contact: newContact });
  },

  getContacts: (req, res) => {
    const store = getStore();
    res.json(store.contacts);
  },

  // FAN VOTING
  submitVote: (req, res) => {
    const store = getStore();
    const { playerId, category } = req.body;
    if (!playerId) return res.status(400).json({ error: 'Player selection required' });

    const newVote = {
      id: 'vt-' + Date.now(),
      playerId,
      category: category || 'Player of the Month',
      createdAt: new Date().toISOString()
    };

    store.votes.push(newVote);
    saveStore(store);

    // Compute tallies
    const tallies = {};
    store.votes.forEach(v => {
      tallies[v.playerId] = (tallies[v.playerId] || 0) + 1;
    });

    res.status(201).json({ message: 'Vote counted!', tallies });
  },

  getVotes: (req, res) => {
    const store = getStore();
    const tallies = {};
    store.votes.forEach(v => {
      tallies[v.playerId] = (tallies[v.playerId] || 0) + 1;
    });
    res.json({ totalVotes: store.votes.length, tallies });
  },

  // ADMIN OVERVIEW METRICS
  getStats: (req, res) => {
    const store = getStore();
    const totalPlayers = store.players.length;
    const upcomingMatches = store.fixtures.filter(f => f.status === 'UPCOMING').length;
    const completedMatches = store.fixtures.filter(f => f.status === 'COMPLETED').length;
    const totalNews = store.news.length;
    const totalSupporters = store.supporters.length;
    const totalOrders = store.orders.length;
    const totalRevenue = store.orders
      .filter(o => o.paymentStatus === 'PAID')
      .reduce((sum, o) => sum + (o.totalAmountKES || 0), 0);

    res.json({
      totalPlayers,
      upcomingMatches,
      completedMatches,
      totalNews,
      totalSupporters,
      totalOrders,
      totalRevenueKES: totalRevenue
    });
  }
};
