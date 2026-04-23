import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { format } from 'date-fns';
import { ChevronRight } from 'lucide-react';
import './InvoiceCard.css';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(amount).replace(/^(\D+)/, '$1 ');
};

const InvoiceCard = ({ invoice }) => {
  const formattedDate = format(new Date(invoice.paymentDue), 'dd MMM yyyy');

  return (
    <Link to={`/invoice/${invoice.id}`} className="invoice-card">
      <span className="invoice-id"><span className="hash">#</span>{invoice.id}</span>
      <span className="invoice-date">Due {formattedDate}</span>
      <span className="client-name">{invoice.clientName || 'Unknown Default'}</span>
      <span className="invoice-total">{formatCurrency(invoice.total)}</span>
      <span className="invoice-status">
        <StatusBadge status={invoice.status} />
      </span>
      <ChevronRight size={16} color="#7C5DFA" />
    </Link>
  );
};

export default InvoiceCard;
