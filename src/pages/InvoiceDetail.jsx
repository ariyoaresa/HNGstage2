import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useInvoices } from '../context/InvoiceContext';
import StatusBadge from '../components/StatusBadge';
import DeleteModal from '../components/DeleteModal';
import InvoiceForm from '../components/InvoiceForm';
import { ChevronLeft } from 'lucide-react';
import { format } from 'date-fns';
import './InvoiceDetail.css';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(amount).replace(/^(\D+)/, '$1 ');
};

const InvoiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { invoices, deleteInvoice, markAsPaid, updateInvoice } = useInvoices();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);

  const invoice = invoices.find(inv => inv.id === id);

  if (!invoice) return <div className="main-content">Invoice not found!</div>;

  const handleDelete = () => {
    deleteInvoice(invoice.id);
    navigate('/');
  };

  const handleEditSave = (updatedInvoice) => {
    updateInvoice(updatedInvoice);
    setIsEditFormOpen(false);
  };

  return (
    <div className="invoice-detail-container">
      <Link to="/" className="back-link">
        <ChevronLeft size={16} color="#7C5DFA" />
        <span>Go back</span>
      </Link>

      <div className="detail-actions-bar">
        <div className="status-section">
          <span>Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="action-buttons hide-mobile">
          <button className="btn btn-secondary" onClick={() => setIsEditFormOpen(true)}>Edit</button>
          <button className="btn btn-danger" onClick={() => setIsDeleteModalOpen(true)}>Delete</button>
          {invoice.status !== 'paid' && (
            <button className="btn btn-primary" onClick={() => markAsPaid(invoice.id)}>Mark as Paid</button>
          )}
        </div>
      </div>

      <div className="invoice-paper">
        <div className="paper-header">
          <div className="id-desc">
            <h1><span className="hash">#</span>{invoice.id}</h1>
            <p>{invoice.description}</p>
          </div>
          <div className="sender-addr text-right">
            <p>{invoice.senderAddress?.street}</p>
            <p>{invoice.senderAddress?.city}</p>
            <p>{invoice.senderAddress?.postCode}</p>
            <p>{invoice.senderAddress?.country}</p>
          </div>
        </div>

        <div className="paper-body">
          <div className="dates-bill">
            <div className="dates">
              <div className="date-group">
                <p className="label">Invoice Date</p>
                <h3>{format(new Date(invoice.createdAt), 'dd MMM yyyy')}</h3>
              </div>
              <div className="date-group">
                <p className="label">Payment Due</p>
                <h3>{format(new Date(invoice.paymentDue), 'dd MMM yyyy')}</h3>
              </div>
            </div>
            <div className="bill-to">
              <p className="label">Bill To</p>
              <h3>{invoice.clientName}</h3>
              <div className="client-addr">
                <p>{invoice.clientAddress?.street}</p>
                <p>{invoice.clientAddress?.city}</p>
                <p>{invoice.clientAddress?.postCode}</p>
                <p>{invoice.clientAddress?.country}</p>
              </div>
            </div>
          </div>
          <div className="sent-to">
            <p className="label">Sent to</p>
            <h3>{invoice.clientEmail}</h3>
          </div>
        </div>

        <div className="items-table">
          <div className="table-header hide-mobile">
            <p className="col-name">Item Name</p>
            <p className="col-qty">QTY.</p>
            <p className="col-price">Price</p>
            <p className="col-total">Total</p>
          </div>
          <div className="table-rows">
            {invoice.items.map((item, index) => (
              <div className="table-row" key={index}>
                <div className="item-name-mobile-col">
                  <p className="item-name">{item.name}</p>
                  <p className="item-qty-price hide-desktop">{item.quantity} x {formatCurrency(item.price)}</p>
                </div>
                <p className="item-qty hide-mobile">{item.quantity}</p>
                <p className="item-price hide-mobile">{formatCurrency(item.price)}</p>
                <p className="item-total">{formatCurrency(item.total)}</p>
              </div>
            ))}
          </div>
          <div className="table-footer">
            <p className="amount-due-label">Amount Due</p>
            <h2>{formatCurrency(invoice.total)}</h2>
          </div>
        </div>
      </div>

      <div className="action-buttons-mobile hide-desktop">
        <button className="btn btn-secondary" onClick={() => setIsEditFormOpen(true)}>Edit</button>
        <button className="btn btn-danger" onClick={() => setIsDeleteModalOpen(true)}>Delete</button>
        {invoice.status !== 'paid' && (
          <button className="btn btn-primary" onClick={() => markAsPaid(invoice.id)}>Mark as Paid</button>
        )}
      </div>

      <DeleteModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={handleDelete} 
        invoiceId={invoice.id} 
      />
      {isEditFormOpen && (
        <InvoiceForm 
          invoice={invoice} 
          onClose={() => setIsEditFormOpen(false)} 
          onSave={handleEditSave} 
        />
      )}
    </div>
  );
};

export default InvoiceDetail;
