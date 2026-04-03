const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

// Get all leads (admins see all, users see only their own)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    
    if (req.user.role !== 'admin') {
      query.createdBy = req.user.id;
    }
    
    const leads = await Lead.find(query)
      .populate('createdBy', 'username email')
      .sort({ createdAt: -1 });
    
    res.json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new lead
router.post('/', auth, async (req, res) => {
  try {
    const { name, email, phone, source, status, followUpDate } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }
    
    const lead = new Lead({
      name,
      email,
      phone: phone || '',
      source: source || 'website',
      status: status || 'new',
      followUpDate: followUpDate || null,
      createdBy: req.user.id
    });
    
    await lead.save();
    res.status(201).json(lead);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single lead
router.get('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('createdBy', 'username email');
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    if (req.user.role !== 'admin' && lead.createdBy._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update lead
router.put('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    if (req.user.role !== 'admin' && lead.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    res.json(updatedLead);
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add note to lead
router.post('/:id/notes', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    if (req.user.role !== 'admin' && lead.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    lead.notes.push({
      content: req.body.content,
      createdBy: req.user.username
    });
    
    await lead.save();
    res.json(lead);
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete lead
router.delete('/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    if (req.user.role !== 'admin' && lead.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ==============================================
// PUBLIC ROUTE - No authentication required
// ==============================================
router.post('/public', async (req, res) => {
  console.log('🔵 Public route hit!');
  console.log('Request body:', req.body);
  
  try {
    const { name, email, phone, message } = req.body;
    
    console.log('Extracted data:', { name, email, phone, message });
    
    // Validate required fields
    if (!name || !email) {
      console.log('❌ Validation failed: Missing name or email');
      return res.status(400).json({ 
        success: false, 
        message: 'Name and email are required' 
      });
    }
    
    // Create new lead from public contact form
    const leadData = {
      name: name,
      email: email,
      phone: phone || '',
      source: 'website',
      status: 'new',
      createdBy: null
    };
    
    // Add note if message exists
    if (message) {
      leadData.notes = [{
        content: `Contact Form Message: ${message}`,
        createdBy: 'Website Visitor'
      }];
    }
    
    console.log('Creating lead with data:', leadData);
    
    const lead = new Lead(leadData);
    await lead.save();
    
    console.log('✅ Lead created successfully:', lead._id);
    
    res.status(201).json({ 
      success: true, 
      message: 'Thank you! We will contact you soon.' 
    });
  } catch (error) {
    console.error('❌ Public form error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error: ' + error.message 
    });
  }
});

module.exports = router;