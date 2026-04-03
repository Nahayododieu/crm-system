import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LeadCard from './LeadCard';

function LeadList({ token, user }) {
  const [leads, setLeads] = useState([]);
  const [filters, setFilters] = useState({ status: '', source: '', search: '' });

  useEffect(() => {
    fetchLeads();
  }, [filters]);

  const fetchLeads = async () => {
    try {
      const params = new URLSearchParams(filters).toString();
      const response = await axios.get(`http://localhost:5000/api/leads?${params}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeads(response.data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await axios.delete(`http://localhost:5000/api/leads/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchLeads();
      } catch (error) {
        console.error('Error deleting lead:', error);
      }
    }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      await axios.put(`http://localhost:5000/api/leads/${id}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchLeads();
    } catch (error) {
      console.error('Error updating lead:', error);
    }
  };

  const handleAddNote = async (id, noteContent) => {
    try {
      await axios.post(`http://localhost:5000/api/leads/${id}/notes`, 
        { content: noteContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchLeads();
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  return (
    <div>
      <div className="lead-header"><h1>Client Leads</h1></div>
      <div className="filters">
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="converted">Converted</option>
          <option value="lost">Lost</option>
        </select>
        <select value={filters.source} onChange={(e) => setFilters({ ...filters, source: e.target.value })}>
          <option value="">All Sources</option>
          <option value="website">Website</option>
          <option value="referral">Referral</option>
          <option value="social_media">Social Media</option>
          <option value="email_campaign">Email Campaign</option>
          <option value="other">Other</option>
        </select>
        <input type="text" placeholder="Search by name or email..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
      </div>
      <div className="leads-grid">
        {leads.map(lead => <LeadCard key={lead._id} lead={lead} onDelete={handleDelete} onUpdate={handleUpdate} onAddNote={handleAddNote} currentUser={user} />)}
      </div>
      {leads.length === 0 && <div style={{ textAlign: 'center', color: 'white', marginTop: '50px' }}>No leads found. Create your first lead!</div>}
    </div>
  );
}

export default LeadList;