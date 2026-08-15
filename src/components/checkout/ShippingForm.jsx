import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, User, Mail, Phone, MapPin, Building, Globe } from 'lucide-react';
import Button from '../common/Button';

const ShippingForm = ({
  initialValues = {},
  onSubmit,
  onBack,
}) => {
  const [formData, setFormData] = useState({
    firstName: initialValues.firstName || '',
    lastName: initialValues.lastName || '',
    email: initialValues.email || '',
    phone: initialValues.phone || '',
    address: initialValues.address || '',
    city: initialValues.city || '',
    state: initialValues.state || '',
    postalCode: initialValues.postalCode || '',
    country: initialValues.country || 'United States',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};

    if (!formData.firstName.trim()) errs.firstName = 'First name is required.';
    if (!formData.lastName.trim()) errs.lastName = 'Last name is required.';

    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (formData.phone.trim().length < 7) {
      errs.phone = 'Please enter a valid phone number.';
    }

    if (!formData.address.trim()) errs.address = 'Street address is required.';
    if (!formData.city.trim()) errs.city = 'City is required.';
    if (!formData.state.trim()) errs.state = 'State / Province is required.';
    if (!formData.postalCode.trim()) errs.postalCode = 'Postal / ZIP code is required.';
    if (!formData.country.trim()) errs.country = 'Country is required.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
      <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-indigo-600" />
        <span>Shipping Address</span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            First Name *
          </label>
          <div className="relative">
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="e.g. Jane"
              className={`w-full text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
                errors.firstName
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                  : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
              }`}
            />
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          {errors.firstName && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.firstName}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Last Name *
          </label>
          <div className="relative">
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="e.g. Doe"
              className={`w-full text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
                errors.lastName
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                  : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
              }`}
            />
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          {errors.lastName && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.lastName}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address *
          </label>
          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="jane.doe@example.com"
              className={`w-full text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
                errors.email
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                  : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
              }`}
            />
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          {errors.email && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Phone Number *
          </label>
          <div className="relative">
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 019-2834"
              className={`w-full text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
                errors.phone
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                  : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
              }`}
            />
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          {errors.phone && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Street Address *
          </label>
          <div className="relative">
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Apartment, suite, unit, building, floor, street"
              className={`w-full text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
                errors.address
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                  : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
              }`}
            />
            <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          {errors.address && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.address}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            City *
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="San Francisco"
            className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
              errors.city
                ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
            }`}
          />
          {errors.city && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.city}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            State / Province *
          </label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="California (CA)"
            className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
              errors.state
                ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
            }`}
          />
          {errors.state && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.state}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Postal / ZIP Code *
          </label>
          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="94103"
            className={`w-full text-sm px-3 py-2.5 rounded-xl border bg-slate-50/50 outline-none transition-all ${
              errors.postalCode
                ? 'border-rose-400 focus:ring-2 focus:ring-rose-200 bg-rose-50/20'
                : 'border-slate-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
            }`}
          />
          {errors.postalCode && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.postalCode}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Country *
          </label>
          <div className="relative">
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full text-sm pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none appearance-none cursor-pointer"
            >
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="India">India</option>
              <option value="Germany">Germany</option>
            </select>
            <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Cart</span>
          </button>
        ) : <div />}

        <Button type="submit" size="lg" icon={ArrowRight}>
          Continue to Payment
        </Button>
      </div>
    </form>
  );
};

export default ShippingForm;
