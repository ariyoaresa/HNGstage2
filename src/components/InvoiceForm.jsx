import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Trash, ChevronLeft } from 'lucide-react';
import './InvoiceForm.css';

const InvoiceForm = ({ invoice, onClose, onSave }) => {
  const isEditing = !!invoice;

  const [formData, setFormData] = useState(
    invoice || {
      senderAddress: { street: '', city: '', postCode: '', country: '' },
      clientName: '',
      clientEmail: '',
      clientAddress: { street: '', city: '', postCode: '', country: '' },
      createdAt: new Date().toISOString().split('T')[0],
      paymentTerms: 30,
      description: '',
      items: [{ id: uuidv4(), name: '', quantity: 1, price: 0, total: 0 }],
      status: 'pending',
      total: 0
    }
  );

  const [errors, setErrors] = useState({});

  const handleSenderChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, senderAddress: { ...prev.senderAddress, [name]: value } }));
  };

  const handleClientChange = (e) => {
    const { name, value } = e.target;
    if (['street', 'city', 'postCode', 'country'].includes(name)) {
      setFormData(prev => ({ ...prev, clientAddress: { ...prev.clientAddress, [name]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    let numValue = value;
    if (field === 'quantity' || field === 'price') {
      numValue = value === '' ? '' : Number(value);
    }
    
    newItems[index] = { ...newItems[index], [field]: numValue };
    
    // Auto calculate total
    if (field === 'quantity' || field === 'price') {
      newItems[index].total = Number(newItems[index].quantity) * Number(newItems[index].price) || 0;
    }
    
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: uuidv4(), name: '', quantity: 1, price: 0, total: 0 }]
    }));
  };

  const removeItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const validate = (draft = false) => {
    let newErrors = {};

    if (!draft) {
      if (!formData.clientName) newErrors.clientName = 'can\'t be empty';
      if (!formData.clientEmail) newErrors.clientEmail = 'can\'t be empty';
      else if (!/\S+@\S+\.\S+/.test(formData.clientEmail)) newErrors.clientEmail = 'invalid email';
      if (!formData.senderAddress.street) newErrors.senderStreet = 'can\'t be empty';
      if (!formData.clientAddress.street) newErrors.clientStreet = 'can\'t be empty';
      if (!formData.description) newErrors.description = 'can\'t be empty';
      
      formData.items.forEach((item, index) => {
        if (!item.name) newErrors[`item_${index}_name`] = 'can\'t be empty';
        if (item.quantity <= 0) newErrors[`item_${index}_quantity`] = 'must be positive';
        if (item.price < 0) newErrors[`item_${index}_price`] = 'must be positive';
      });

      if (formData.items.length === 0) {
        newErrors.general = 'An item must be added';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (status) => {
    const isValid = validate(status === 'draft');
    if (!isValid) return;

    const total = formData.items.reduce((acc, item) => acc + item.total, 0);
    
    // Add payment due purely based on creation and payment terms
    const createdDate = new Date(formData.createdAt);
    createdDate.setDate(createdDate.getDate() + Number(formData.paymentTerms));
    const paymentDue = createdDate.toISOString().split('T')[0];

    const finalInvoice = {
      ...formData,
      id: isEditing ? formData.id : Math.random().toString(36).substr(2, 6).toUpperCase(),
      status: status,
      total,
      paymentDue
    };

    onSave(finalInvoice);
  };

  return (
    <div className="invoice-form-overlay" onClick={onClose}>
      <div className="invoice-form-container" onClick={e => e.stopPropagation()}>
        <div className="form-header-mobile hide-desktop" onClick={onClose}>
          <ChevronLeft size={16} color="#7C5DFA" />
          <span>Go back</span>
        </div>
        <h2>{isEditing ? `Edit #` : ''}{isEditing ? <span className="hash-form">{formData.id}</span> : 'New Invoice'}</h2>
        
        <div className="form-scrollable">
          <section className="form-section">
            <h4>Bill From</h4>
            <div className="input-group">
              <label className="input-label">Street Address {errors.senderStreet && <span className="error-msg">{errors.senderStreet}</span>}</label>
              <input type="text" className={`input-field ${errors.senderStreet ? 'error' : ''}`} name="street" value={formData.senderAddress.street} onChange={handleSenderChange} />
            </div>
            <div className="form-row-3">
              <div className="input-group">
                <label className="input-label">City</label>
                <input type="text" className="input-field" name="city" value={formData.senderAddress.city} onChange={handleSenderChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Post Code</label>
                <input type="text" className="input-field" name="postCode" value={formData.senderAddress.postCode} onChange={handleSenderChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Country</label>
                <input type="text" className="input-field" name="country" value={formData.senderAddress.country} onChange={handleSenderChange} />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h4>Bill To</h4>
            <div className="input-group">
              <label className="input-label">Client's Name {errors.clientName && <span className="error-msg">{errors.clientName}</span>}</label>
              <input type="text" className={`input-field ${errors.clientName ? 'error' : ''}`} name="clientName" value={formData.clientName} onChange={handleClientChange} />
            </div>
            <div className="input-group">
              <label className="input-label">Client's Email {errors.clientEmail && <span className="error-msg">{errors.clientEmail}</span>}</label>
              <input type="email" className={`input-field ${errors.clientEmail ? 'error' : ''}`} name="clientEmail" value={formData.clientEmail} onChange={handleClientChange} placeholder="e.g. email@example.com" />
            </div>
            <div className="input-group">
              <label className="input-label">Street Address {errors.clientStreet && <span className="error-msg">{errors.clientStreet}</span>}</label>
              <input type="text" className={`input-field ${errors.clientStreet ? 'error' : ''}`} name="street" value={formData.clientAddress.street} onChange={handleClientChange} />
            </div>
            <div className="form-row-3">
              <div className="input-group">
                <label className="input-label">City</label>
                <input type="text" className="input-field" name="city" value={formData.clientAddress.city} onChange={handleClientChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Post Code</label>
                <input type="text" className="input-field" name="postCode" value={formData.clientAddress.postCode} onChange={handleClientChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Country</label>
                <input type="text" className="input-field" name="country" value={formData.clientAddress.country} onChange={handleClientChange} />
              </div>
            </div>

            <div className="form-row-2">
              <div className="input-group">
                <label className="input-label">Invoice Date</label>
                <input type="date" className="input-field" name="createdAt" value={formData.createdAt} onChange={handleClientChange} disabled={isEditing} />
              </div>
              <div className="input-group">
                <label className="input-label">Payment Terms</label>
                <select className="input-field" name="paymentTerms" value={formData.paymentTerms} onChange={handleClientChange}>
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={14}>Net 14 Days</option>
                  <option value={30}>Net 30 Days</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Project Description {errors.description && <span className="error-msg">{errors.description}</span>}</label>
              <input type="text" className={`input-field ${errors.description ? 'error' : ''}`} name="description" value={formData.description} onChange={handleClientChange} />
            </div>
          </section>

          <section className="form-section item-list">
            <h3>Item List</h3>
            {formData.items.map((item, index) => (
              <div className="item-row" key={item.id}>
                <div className="input-group name-col">
                  <label className="input-label">Item Name</label>
                  <input type="text" className={`input-field ${errors[`item_${index}_name`] ? 'error' : ''}`} value={item.name} onChange={(e) => handleItemChange(index, 'name', e.target.value)} />
                </div>
                <div className="input-row-mobile">
                  <div className="input-group qty-col">
                    <label className="input-label">Qty.</label>
                    <input type="number" className={`input-field ${errors[`item_${index}_quantity`] ? 'error' : ''}`} value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', e.target.value)} />
                  </div>
                  <div className="input-group price-col">
                    <label className="input-label">Price</label>
                    <input type="number" className={`input-field ${errors[`item_${index}_price`] ? 'error' : ''}`} value={item.price} onChange={(e) => handleItemChange(index, 'price', e.target.value)} />
                  </div>
                  <div className="input-group total-col">
                    <label className="input-label">Total</label>
                    <div className="item-total-text">{item.total.toFixed(2)}</div>
                  </div>
                  <button className="delete-item-btn" onClick={() => removeItem(index)} aria-label="Delete item">
                    <Trash size={20} color="#888EB0" />
                  </button>
                </div>
              </div>
            ))}
            {errors.general && <div className="error-msg text-sm mb-4">{errors.general}</div>}
            <button className="btn btn-secondary w-full" onClick={addItem}>+ Add New Item</button>
          </section>
        </div>

        <div className="form-actions">
          {!isEditing ? (
            <>
              <button className="btn btn-secondary" onClick={onClose}>Discard</button>
              <div className="right-actions">
                <button className="btn btn-dark" onClick={() => handleSubmit('draft')}>Save as Draft</button>
                <button className="btn btn-primary" onClick={() => handleSubmit('pending')}>Save & Send</button>
              </div>
            </>
          ) : (
            <div className="right-actions-edit">
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleSubmit('pending')}>Save Changes</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceForm;
