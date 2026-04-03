import React, { useState } from 'react';

function LeadCard({ lead, onDelete, onUpdate, onAddNote, currentUser }) {
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [editData, setEditData] = useState({
    name: lead.name,
    email: lead.email,
    phone: lead.phone || '',
    source: lead.source,
    status: lead.status,
    followUpDate: lead.followUpDate ? lead.followUpDate.split('T')[0] : ''
  });

  const getStatusClass = (status) => {
    switch(status) {
      case 'new': return 'status-new';
      case 'contacted': return 'status-contacted';
      case 'converted': return 'status-converted';
      case 'lost': return 'status-lost';
      default: return '';
    }
  };

  const formatSource = (source) => {
    const sources = {
      'website': '🌐 Website',
      'referral': '🤝 Referral',
      'social_media': '📱 Social Media',
      'email_campaign': '📧 Email Campaign',
      'other': '📌 Other'
    };
    return sources[source] || source;
  };

  const handleAddNote = () => {
    if (noteContent.trim()) {
      onAddNote(lead._id, noteContent);
      setNoteContent('');
      setShowNoteModal(false);
    }
  };

  const handleUpdate = () => {
    onUpdate(lead._id, editData);
    setShowEditModal(false);
  };

  return (
    <div className="lead-card">
      <div className="lead-name">{lead.name}</div>
      <div className="lead-email">{lead.email}</div>
      {lead.phone && <div className="lead-phone">📞 {lead.phone}</div>}
      <div className={`lead-status ${getStatusClass(lead.status)}`}>{lead.status.toUpperCase()}</div>
      <div className="lead-source">{formatSource(lead.source)}</div>
      {lead.followUpDate && <div className="lead-followup">📅 Follow-up: {new Date(lead.followUpDate).toLocaleDateString()}</div>}
      
      {lead.notes && lead.notes.length > 0 && (
        <div className="lead-notes">
          <h4>📝 Notes ({lead.notes.length})</h4>
          {lead.notes.slice(-3).map((note, idx) => (
            <div key={idx} className="note-item">
              <div className="note-text">{note.content}</div>
              <div className="note-meta">{new Date(note.createdAt).toLocaleDateString()} by {note.createdBy}</div>
            </div>
          ))}
        </div>
      )}
      
      <div className="lead-actions">
        <button className="btn-edit" onClick={() => setShowEditModal(true)}>Edit</button>
        <button className="btn-note" onClick={() => setShowNoteModal(true)}>Add Note</button>
        <button className="btn-delete" onClick={() => onDelete(lead._id)}>Delete</button>
      </div>

      {/* Note Modal */}
      {showNoteModal && (
        <div className="modal" onClick={() => setShowNoteModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Add Note for {lead.name}</h3>
            <div className="form-group">
              <label>Note Content</label>
              <textarea rows="4" value={noteContent} onChange={(e) => setNoteContent(e.target.value)} placeholder="Enter your note here..." />
            </div>
            <div className="modal-buttons">
              <button className="btn-submit" onClick={handleAddNote}>Add Note</button>
              <button className="btn-delete" onClick={() => setShowNoteModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Lead</h3>
            <div className="form-group">
              <label>Name</label>
              <input type="text" value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" value={editData.phone} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={editData.status} onChange={(e) => setEditData({ ...editData, status: e.target.value })}>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>
            </div>
            <div className="form-group">
              <label>Source</label>
              <select value={editData.source} onChange={(e) => setEditData({ ...editData, source: e.target.value })}>
                <option value="website">Website</option>
                <option value="referral">Referral</option>
                <option value="social_media">Social Media</option>
                <option value="email_campaign">Email Campaign</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="modal-buttons">
              <button className="btn-submit" onClick={handleUpdate}>Save Changes</button>
              <button className="btn-delete" onClick={() => setShowEditModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadCard;