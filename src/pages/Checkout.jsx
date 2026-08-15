import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import StepIndicator from '../components/checkout/StepIndicator';
import ShippingForm from '../components/checkout/ShippingForm';
import PaymentMethod from '../components/checkout/PaymentMethod';
import OrderReviewStep from '../components/checkout/OrderReviewStep';
import OrderSummary from '../components/cart/OrderSummary';
import Breadcrumbs from '../components/common/Breadcrumbs';

const Checkout = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    subtotal,
    discountAmount,
    coupon,
    shipping,
    tax,
    total,
    clearCart,
  } = useCart();
  const { createOrder } = useOrders();

  const [currentStep, setCurrentStep] = useState(1);
  const [shippingData, setShippingData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });

  const [paymentData, setPaymentData] = useState({
    method: 'card',
    paymentSummary: 'Credit / Debit Card (Ending in 4242)',
  });

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    if (cartItems.length === 0 && !isPlacingOrder) {
      navigate('/cart');
    }
  }, [cartItems.length, navigate, isPlacingOrder]);

  const handleShippingSubmit = (data) => {
    setShippingData(data);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = (data) => {
    setPaymentData(data);
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);

    try {
      await new Promise((res) => setTimeout(res, 800));

      const newOrder = createOrder({
        items: cartItems,
        shippingAddress: shippingData,
        paymentMethod: paymentData.paymentSummary,
        pricing: {
          subtotal,
          shipping,
          tax,
          discount: discountAmount,
          total,
        },
      });

      clearCart();
      navigate(`/order-success?orderId=${newOrder.id}`);
    } catch (err) {
      console.error('Error placing order:', err);
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: 'Cart', path: '/cart' },
          { label: 'Checkout' },
        ]}
        className="mb-8"
      />

      <StepIndicator currentStep={currentStep} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-8">
          {currentStep === 1 && (
            <ShippingForm
              initialValues={shippingData}
              onSubmit={handleShippingSubmit}
              onBack={() => navigate('/cart')}
            />
          )}

          {currentStep === 2 && (
            <PaymentMethod
              initialValues={paymentData}
              onSubmit={handlePaymentSubmit}
              onBack={() => setCurrentStep(1)}
            />
          )}

          {currentStep === 3 && (
            <OrderReviewStep
              shippingAddress={shippingData}
              paymentInfo={paymentData}
              cartItems={cartItems}
              pricing={{ subtotal, shipping, tax, discount: discountAmount, total }}
              onEditShipping={() => setCurrentStep(1)}
              onEditPayment={() => setCurrentStep(2)}
              onPlaceOrder={handlePlaceOrder}
              isPlacingOrder={isPlacingOrder}
            />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-24">
            <OrderSummary
              subtotal={subtotal}
              shipping={shipping}
              tax={tax}
              discountAmount={discountAmount}
              coupon={coupon}
              total={total}
              showCheckoutButton={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
