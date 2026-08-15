import React, { useState } from 'react';
import { CreditCard, Smartphone, Banknote, ArrowRight, ArrowLeft, ShieldCheck, Lock } from 'lucide-react';
import Button from '../common/Button';

const PaymentMethod = ({
  initialValues = {},
  onSubmit,
  onBack,
}) => {
  const [method, setMethod] = useState(initialValues.method || 'card');
  const [cardData, setCardData] = useState({
    cardNumber: initialValues.cardNumber || '',
    cardHolder: initialValues.cardHolder || '',
    expiry: initialValues.expiry || '',
    cvv: initialValues.cvv || '',
  });
  const [upiId, setUpiId] = useState(initialValues.upiId || '');
  const [errors, setErrors] = useState({});

  const handleCardNumberChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardData((prev) => ({ ...prev, cardNumber: formatted }));
    if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: '' }));
  };

  const handleExpiryChange = (e) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 3) {
      raw = `${raw.slice(0, 2)}/${raw.slice(2)}`;
    }
    setCardData((prev) => ({ ...prev, expiry: raw }));
    if (errors.expiry) setErrors((prev) => ({ ...prev, expiry: '' }));
  };

  const validate = () => {
    const errs = {};

    if (method === 'card') {
      const cleanCard = cardData.cardNumber.replace(/\s/g, '');
      if (!cleanCard) {
        errs.cardNumber = 'Card number is required.';
      } else if (cleanCard.length < 15) {
        errs.cardNumber = 'Please enter a valid 16-digit card number.';
      }

      if (!cardData.cardHolder.trim()) {
        errs.cardHolder = 'Cardholder name is required.';
      }

      if (!cardData.expiry.trim()) {
        errs.expiry = 'Expiration date is required.';
      } else if (!/^\d{2}\/\d{2}$/.test(cardData.expiry)) {
        errs.expiry = 'Use MM/YY format.';
      }

      if (!cardData.cvv.trim()) {
        errs.cvv = 'CVV is required.';
      } else if (cardData.cvv.length < 3) {
        errs.cvv = 'Valid 3-4 digit CVV required.';
      }
    } else if (method === 'upi') {
      if (!upiId.trim()) {
        errs.upiId = 'UPI ID is required.';
      } else if (!/^[a-zA-Z0-9.\-_]{2,49}@[a-zA-Z]{2,49}$/.test(upiId.trim())) {
        errs.upiId = 'Please enter a valid UPI ID (e.g. yourname@okhdfcbank).';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      let paymentSummary = '';
      if (method === 'card') {
        const last4 = cardData.cardNumber.replace(/\s/g, '').slice(-4) || '4242';
        paymentSummary = `Credit / Debit Card (Ending in ${last4})`;
      } else if (method === 'upi') {
        paymentSummary = `UPI Payment (${upiId})`;
      } else {
        paymentSummary = 'Cash on Delivery (COD)';
      }

      onSubmit({
        method,
        cardData,
        upiId,
        paymentSummary,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-indigo-600" />
          <span>Payment Method</span>
        </h3>
        <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          <Lock className="w-3 h-3" />
          <span>Encrypted Sandbox</span>
        </span>
      </div>

      <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-900 leading-relaxed mb-6">
        <p className="font-semibold mb-0.5">ℹ️ Frontend Demo Simulation Mode</p>
        <p className="text-slate-600">
          This is a portfolio demonstration. No real financial data is processed. You can enter any mock card or UPI ID.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setMethod('card');
            setErrors({});
          }}
          className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all cursor-pointer ${
            method === 'card'
              ? 'border-indigo-600 bg-indigo-50/40 ring-2 ring-indigo-100'
              : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
          }`}
        >
          <CreditCard className={`w-5 h-5 mb-2 ${method === 'card' ? 'text-indigo-600' : 'text-slate-500'}`} />
          <span className="text-sm font-bold text-slate-900">Card</span>
          <span className="text-[11px] text-slate-600">Credit / Debit</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMethod('upi');
            setErrors({});
          }}
          className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all cursor-pointer ${
            method === 'upi'
              ? 'border-indigo-600 bg-indigo-50/40 ring-2 ring-indigo-100'
              : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
          }`}
        >
          <Smartphone className={`w-5 h-5 mb-2 ${method === 'upi' ? 'text-indigo-600' : 'text-slate-500'}`} />
          <span className="text-sm font-bold text-slate-900">UPI / QR</span>
          <span className="text-[11px] text-slate-600">GPay, PhonePe, Paytm</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMethod('cod');
            setErrors({});
          }}
          className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all cursor-pointer ${
            method === 'cod'
              ? 'border-indigo-600 bg-indigo-50/40 ring-2 ring-indigo-100'
              : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
          }`}
        >
          <Banknote className={`w-5 h-5 mb-2 ${method === 'cod' ? 'text-indigo-600' : 'text-slate-500'}`} />
          <span className="text-sm font-bold text-slate-900">Cash on Delivery</span>
          <span className="text-[11px] text-slate-600">Pay upon delivery</span>
        </button>
      </div>

      {method === 'card' && (
        <div className="space-y-4 p-5 rounded-2xl bg-slate-50/60 border border-slate-200">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Card Number *
            </label>
            <input
              type="text"
              value={cardData.cardNumber}
              onChange={handleCardNumberChange}
              placeholder="4242 4242 4242 4242"
              maxLength={19}
              className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-white outline-none font-mono ${
                errors.cardNumber ? 'border-rose-400 focus:ring-2 focus:ring-rose-200' : 'border-slate-200 focus:border-indigo-500'
              }`}
            />
            {errors.cardNumber && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.cardNumber}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Cardholder Name *
            </label>
            <input
              type="text"
              value={cardData.cardHolder}
              onChange={(e) => {
                setCardData((p) => ({ ...p, cardHolder: e.target.value }));
                if (errors.cardHolder) setErrors((p) => ({ ...p, cardHolder: '' }));
              }}
              placeholder="Jane Doe"
              className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-white outline-none ${
                errors.cardHolder ? 'border-rose-400 focus:ring-2 focus:ring-rose-200' : 'border-slate-200 focus:border-indigo-500'
              }`}
            />
            {errors.cardHolder && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.cardHolder}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Expiry Date *
              </label>
              <input
                type="text"
                value={cardData.expiry}
                onChange={handleExpiryChange}
                placeholder="MM/YY"
                maxLength={5}
                className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-white outline-none font-mono ${
                  errors.expiry ? 'border-rose-400 focus:ring-2 focus:ring-rose-200' : 'border-slate-200 focus:border-indigo-500'
                }`}
              />
              {errors.expiry && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.expiry}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                CVV / CVC *
              </label>
              <input
                type="password"
                value={cardData.cvv}
                onChange={(e) => {
                  setCardData((p) => ({ ...p, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }));
                  if (errors.cvv) setErrors((p) => ({ ...p, cvv: '' }));
                }}
                placeholder="123"
                maxLength={4}
                className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-white outline-none font-mono ${
                  errors.cvv ? 'border-rose-400 focus:ring-2 focus:ring-rose-200' : 'border-slate-200 focus:border-indigo-500'
                }`}
              />
              {errors.cvv && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.cvv}</p>}
            </div>
          </div>
        </div>
      )}

      {method === 'upi' && (
        <div className="p-5 rounded-2xl bg-slate-50/60 border border-slate-200">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
            Virtual Payment Address (UPI ID) *
          </label>
          <input
            type="text"
            value={upiId}
            onChange={(e) => {
              setUpiId(e.target.value);
              if (errors.upiId) setErrors((p) => ({ ...p, upiId: '' }));
            }}
            placeholder="username@okhdfcbank or phone@paytm"
            className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-white outline-none ${
              errors.upiId ? 'border-rose-400 focus:ring-2 focus:ring-rose-200' : 'border-slate-200 focus:border-indigo-500'
            }`}
          />
          {errors.upiId && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.upiId}</p>}
          <p className="text-xs text-slate-600 mt-2">
            A simulated authorization request will be sent to your UPI App after clicking Review.
          </p>
        </div>
      )}

      {method === 'cod' && (
        <div className="p-5 rounded-2xl bg-slate-50/60 border border-slate-200 text-sm text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900 mb-1">Cash on Delivery Selected</p>
          <p className="text-slate-600 text-xs">
            You will pay in cash or digital scan-to-pay when the courier delivers your package to your doorstep.
          </p>
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shipping</span>
        </button>

        <Button type="submit" size="lg" icon={ArrowRight}>
          Review Order
        </Button>
      </div>
    </form>
  );
};

export default PaymentMethod;
