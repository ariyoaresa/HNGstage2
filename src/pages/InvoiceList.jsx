import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext';
import FilterDropdown from '../components/FilterDropdown';
import InvoiceCard from '../components/InvoiceCard';
import EmptyState from '../components/EmptyState';
import InvoiceForm from '../components/InvoiceForm';
import { Plus } from 'lucide-react';
import './InvoiceList.css';

const InvoiceList = () => {
  const { invoices, addInvoice } = useInvoices();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredInvoices = invoices.filter(inv => {
    if (selectedFilters.length === 0) return true;
    return selectedFilters.includes(inv.status);
  });

  return (
    <div className="invoice-list-container">
      <header className="list-header">
        <div className="header-left">
          <h1>Invoices</h1>
          <p>{filteredInvoices.length === 0 ? 'No invoices' : `${filteredInvoices.length} invoices`}</p>
        </div>
        <div className="header-right">
          <FilterDropdown selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters} />
          <button className="btn btn-primary new-invoice-btn" onClick={() => setIsFormOpen(true)}>
            <div className="plus-icon"><Plus size={16} strokeWidth={3} /></div>
            <span>New <span className="hide-mobile">Invoice</span></span>
          </button>
        </div>
      </header>

      <div className="list-content">
        {filteredInvoices.length === 0 ? (
          <EmptyState />
        ) : (
          filteredInvoices.map(invoice => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))
        )}
      </div>

      {isFormOpen && (
        <InvoiceForm 
          onClose={() => setIsFormOpen(false)} 
          onSave={(newInvoice) => {
            addInvoice(newInvoice);
            setIsFormOpen(false);
          }} 
        />
      )}
    </div>
  );
};

export default InvoiceList;
