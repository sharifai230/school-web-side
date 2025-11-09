
import React, { useState } from 'react';

const PaymentPage: React.FC = () => {
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [invoiceUrl, setInvoiceUrl] = useState('');

  const handlePayment = () => {
    setPaymentStatus('processing');
    // Simulate API call to Paystack and backend verification
    setTimeout(() => {
      const isSuccess = Math.random() > 0.1; // 90% success rate
      if (isSuccess) {
        setPaymentStatus('success');
        setInvoiceUrl('#/student/invoice/mock-invoice-123'); // Mock invoice URL
      } else {
        setPaymentStatus('failed');
      }
    }, 2000);
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Fee Payment</h1>
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg max-w-md mx-auto">
        {paymentStatus === 'idle' && (
          <>
            <h2 className="text-2xl font-semibold text-center mb-2">School Fees: Session 2023/2024</h2>
            <p className="text-4xl font-bold text-center text-primary mb-6">$1,200.00</p>
            <button
              onClick={handlePayment}
              className="w-full bg-secondary text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition duration-300"
            >
              Pay Now with Paystack
            </button>
          </>
        )}
        {paymentStatus === 'processing' && (
          <div className="text-center">
            <p className="text-lg font-semibold">Processing payment...</p>
            <p className="text-gray-500">Please wait, do not close this window.</p>
          </div>
        )}
        {paymentStatus === 'success' && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-green-500 mb-4">Payment Successful!</h2>
            <p className="mb-6">Your payment has been confirmed. Thank you!</p>
            <a href={invoiceUrl} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300">
              Download Invoice
            </a>
          </div>
        )}
        {paymentStatus === 'failed' && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-500 mb-4">Payment Failed</h2>
            <p className="mb-6">There was an issue with your payment. Please try again.</p>
            <button
              onClick={() => setPaymentStatus('idle')}
              className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
