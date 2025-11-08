import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItemsArray, selectCartTotal } from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';
import jsPDF from 'jspdf';

const InvoiceGenerator = ({ orderData, onClose }) => {
  const cartItems = useSelector(selectCartItemsArray);
  const cartTotal = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  const [invoiceData] = useState({
    invoiceNumber: `INV-${Date.now()}`,
    date: new Date().toLocaleDateString(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    customerInfo: {
      name: orderData?.customerName || 'John Doe',
      email: orderData?.customerEmail || 'john.doe@example.com',
      address: orderData?.address || '123 Main St, City, State 12345',
      phone: orderData?.phone || '+1-555-0123',
    },
    companyInfo: {
      name: 'E-Commerce Store',
      address: '456 Business Ave, Commerce City, State 67890',
      phone: '+1-555-0456',
      email: 'info@ecommercestore.com',
      website: 'www.ecommercestore.com',
    },
    items: cartItems.length > 0 ? cartItems : [
      {
        product: {
          id: 1,
          title: 'Sample Product',
          price: 29.99,
        },
        quantity: 2,
      }
    ],
    subtotal: cartTotal || 59.98,
    tax: (cartTotal || 59.98) * 0.08,
    shipping: 9.99,
    discount: 5.00,
  });

  const total = invoiceData.subtotal + invoiceData.tax + invoiceData.shipping - invoiceData.discount;

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Set font
    doc.setFont('helvetica');
    
    // Header
    doc.setFontSize(24);
    doc.setTextColor(0, 123, 255);
    doc.text(invoiceData.companyInfo.name, 20, 30);
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('INVOICE', 150, 30);
    
    // Company Info
    doc.setFontSize(10);
    doc.text(invoiceData.companyInfo.address, 20, 45);
    doc.text(`Phone: ${invoiceData.companyInfo.phone}`, 20, 55);
    doc.text(`Email: ${invoiceData.companyInfo.email}`, 20, 65);
    doc.text(`Website: ${invoiceData.companyInfo.website}`, 20, 75);
    
    // Invoice Details
    doc.text(`Invoice #: ${invoiceData.invoiceNumber}`, 150, 45);
    doc.text(`Date: ${invoiceData.date}`, 150, 55);
    doc.text(`Due Date: ${invoiceData.dueDate}`, 150, 65);
    
    // Customer Info
    doc.setFontSize(12);
    doc.text('Bill To:', 20, 95);
    doc.setFontSize(10);
    doc.text(invoiceData.customerInfo.name, 20, 105);
    doc.text(invoiceData.customerInfo.address, 20, 115);
    doc.text(`Phone: ${invoiceData.customerInfo.phone}`, 20, 125);
    doc.text(`Email: ${invoiceData.customerInfo.email}`, 20, 135);
    
    // Table Header
    const tableTop = 155;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Description', 20, tableTop);
    doc.text('Qty', 120, tableTop);
    doc.text('Price', 140, tableTop);
    doc.text('Total', 170, tableTop);
    
    // Draw line under header
    doc.line(20, tableTop + 5, 190, tableTop + 5);
    
    // Table Items
    doc.setFont('helvetica', 'normal');
    let yPosition = tableTop + 15;
    
    invoiceData.items.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      
      doc.text(item.product.title.substring(0, 30), 20, yPosition);
      doc.text(item.quantity.toString(), 120, yPosition);
      doc.text(`$${item.product.price.toFixed(2)}`, 140, yPosition);
      doc.text(`$${itemTotal.toFixed(2)}`, 170, yPosition);
      
      yPosition += 10;
    });
    
    // Totals
    const totalsTop = yPosition + 20;
    doc.line(120, totalsTop - 10, 190, totalsTop - 10);
    
    doc.text('Subtotal:', 120, totalsTop);
    doc.text(`$${invoiceData.subtotal.toFixed(2)}`, 170, totalsTop);
    
    doc.text('Tax (8%):', 120, totalsTop + 10);
    doc.text(`$${invoiceData.tax.toFixed(2)}`, 170, totalsTop + 10);
    
    doc.text('Shipping:', 120, totalsTop + 20);
    doc.text(`$${invoiceData.shipping.toFixed(2)}`, 170, totalsTop + 20);
    
    doc.text('Discount:', 120, totalsTop + 30);
    doc.text(`-$${invoiceData.discount.toFixed(2)}`, 170, totalsTop + 30);
    
    doc.setFont('helvetica', 'bold');
    doc.text('Total:', 120, totalsTop + 45);
    doc.text(`$${total.toFixed(2)}`, 170, totalsTop + 45);
    
    // Footer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Thank you for your business!', 20, 270);
    doc.text('Payment is due within 30 days of invoice date.', 20, 280);
    
    // Save the PDF
    doc.save(`invoice-${invoiceData.invoiceNumber}.pdf`);
    
    dispatch(addNotification({
      type: 'success',
      message: 'Invoice PDF generated successfully!',
      duration: 3000,
    }));
  };

  const sendInvoiceEmail = () => {
    // Simulate sending email
    dispatch(addNotification({
      type: 'success',
      message: `Invoice sent to ${invoiceData.customerInfo.email}`,
      duration: 3000,
    }));
  };

  const printInvoice = () => {
    window.print();
    dispatch(addNotification({
      type: 'info',
      message: 'Opening print dialog...',
      duration: 2000,
    }));
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Invoice Generator</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.content}>
          {/* Invoice Preview */}
          <div style={styles.invoicePreview} id="invoice-content">
            {/* Header */}
            <div style={styles.invoiceHeader}>
              <div style={styles.companyInfo}>
                <h1 style={styles.companyName}>{invoiceData.companyInfo.name}</h1>
                <p>{invoiceData.companyInfo.address}</p>
                <p>Phone: {invoiceData.companyInfo.phone}</p>
                <p>Email: {invoiceData.companyInfo.email}</p>
              </div>
              <div style={styles.invoiceDetails}>
                <h2 style={styles.invoiceTitle}>INVOICE</h2>
                <p><strong>Invoice #:</strong> {invoiceData.invoiceNumber}</p>
                <p><strong>Date:</strong> {invoiceData.date}</p>
                <p><strong>Due Date:</strong> {invoiceData.dueDate}</p>
              </div>
            </div>

            {/* Customer Info */}
            <div style={styles.customerSection}>
              <h3>Bill To:</h3>
              <div style={styles.customerInfo}>
                <p><strong>{invoiceData.customerInfo.name}</strong></p>
                <p>{invoiceData.customerInfo.address}</p>
                <p>Phone: {invoiceData.customerInfo.phone}</p>
                <p>Email: {invoiceData.customerInfo.email}</p>
              </div>
            </div>

            {/* Items Table */}
            <div style={styles.itemsSection}>
              <table style={styles.itemsTable}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.th}>Description</th>
                    <th style={styles.th}>Quantity</th>
                    <th style={styles.th}>Price</th>
                    <th style={styles.th}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceData.items.map((item, index) => (
                    <tr key={index} style={styles.tableRow}>
                      <td style={styles.td}>{item.product.title}</td>
                      <td style={styles.td}>{item.quantity}</td>
                      <td style={styles.td}>${item.product.price.toFixed(2)}</td>
                      <td style={styles.td}>${(item.product.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div style={styles.totalsSection}>
              <div style={styles.totalsTable}>
                <div style={styles.totalRow}>
                  <span>Subtotal:</span>
                  <span>${invoiceData.subtotal.toFixed(2)}</span>
                </div>
                <div style={styles.totalRow}>
                  <span>Tax (8%):</span>
                  <span>${invoiceData.tax.toFixed(2)}</span>
                </div>
                <div style={styles.totalRow}>
                  <span>Shipping:</span>
                  <span>${invoiceData.shipping.toFixed(2)}</span>
                </div>
                <div style={styles.totalRow}>
                  <span>Discount:</span>
                  <span>-${invoiceData.discount.toFixed(2)}</span>
                </div>
                <div style={{...styles.totalRow, ...styles.grandTotal}}>
                  <span><strong>Total:</strong></span>
                  <span><strong>${total.toFixed(2)}</strong></span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={styles.invoiceFooter}>
              <p>Thank you for your business!</p>
              <p>Payment is due within 30 days of invoice date.</p>
            </div>
          </div>

          {/* Actions */}
          <div style={styles.actions}>
            <button onClick={generatePDF} style={styles.pdfButton}>
              📄 Download PDF
            </button>
            <button onClick={sendInvoiceEmail} style={styles.emailButton}>
              📧 Send Email
            </button>
            <button onClick={printInvoice} style={styles.printButton}>
              🖨️ Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 12,
    width: '95%',
    maxWidth: 900,
    maxHeight: '95vh',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 25px',
    borderBottom: '1px solid #eee',
    backgroundColor: '#f8f9fa',
  },
  title: {
    margin: 0,
    fontSize: 24,
    color: '#333',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    color: '#666',
  },
  content: {
    padding: 25,
    maxHeight: 'calc(95vh - 80px)',
    overflowY: 'auto',
  },
  invoicePreview: {
    backgroundColor: 'white',
    border: '1px solid #ddd',
    padding: 30,
    marginBottom: 20,
    fontFamily: 'Arial, sans-serif',
  },
  invoiceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottom: '2px solid #007bff',
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    color: '#007bff',
    margin: '0 0 10px 0',
    fontSize: 28,
  },
  invoiceDetails: {
    textAlign: 'right',
  },
  invoiceTitle: {
    color: '#333',
    margin: '0 0 15px 0',
    fontSize: 24,
  },
  customerSection: {
    marginBottom: 30,
  },
  customerInfo: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 5,
  },
  itemsSection: {
    marginBottom: 30,
  },
  itemsTable: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#007bff',
    color: 'white',
  },
  th: {
    padding: 12,
    textAlign: 'left',
    borderBottom: '2px solid #ddd',
  },
  tableRow: {
    borderBottom: '1px solid #ddd',
  },
  td: {
    padding: 12,
  },
  totalsSection: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: 30,
  },
  totalsTable: {
    minWidth: 250,
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '5px 0',
    borderBottom: '1px solid #eee',
  },
  grandTotal: {
    borderTop: '2px solid #333',
    borderBottom: '2px solid #333',
    fontSize: 18,
    marginTop: 10,
    paddingTop: 10,
  },
  invoiceFooter: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    borderTop: '1px solid #eee',
    paddingTop: 20,
  },
  actions: {
    display: 'flex',
    gap: 15,
    justifyContent: 'center',
  },
  pdfButton: {
    padding: '12px 24px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
  },
  emailButton: {
    padding: '12px 24px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
  },
  printButton: {
    padding: '12px 24px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
  },
};

export default InvoiceGenerator;