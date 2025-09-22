import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CreditCardIcon,
  LockClosedIcon,
  CheckCircleIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: '',
    city: '',
    country: '',
    postalCode: ''
  });

  // Sample cart items
  const cartItems = [
    {
      id: 1,
      title: 'تطوير تطبيقات الويب باستخدام React و Node.js',
      instructor: 'أحمد محمد',
      rating: 4.8,
      price: 199,
      originalPrice: 299,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=150&h=100&fit=crop'
    },
    {
      id: 2,
      title: 'أساسيات التصميم الجرافيكي والهوية البصرية',
      instructor: 'سارة أحمد',
      rating: 4.9,
      price: 149,
      originalPrice: 249,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=150&h=100&fit=crop'
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + item.originalPrice, 0);
  const savings = originalTotal - subtotal;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle payment processing
    console.log('Processing payment...', formData);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <StarIcon
        key={index}
        className={`h-3 w-3 ${index < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">إتمام الشراء</h1>
          <nav className="text-sm text-gray-600 mt-2">
            <Link to="/cart" className="hover:text-udemy-purple">السلة</Link>
            <span className="mx-2">›</span>
            <span>الدفع</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Billing Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-6">معلومات الفواتير</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الأول *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الأخير *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    العنوان
                  </label>
                  <input
                    type="text"
                    name="billingAddress"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                    value={formData.billingAddress}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      المدينة
                    </label>
                    <input
                      type="text"
                      name="city"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البلد
                    </label>
                    <select
                      name="country"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                      value={formData.country}
                      onChange={handleChange}
                    >
                      <option value="">اختر البلد</option>
                      <option value="SA">السعودية</option>
                      <option value="AE">الإمارات</option>
                      <option value="EG">مصر</option>
                      <option value="JO">الأردن</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الرمز البريدي
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                      value={formData.postalCode}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-6">طريقة الدفع</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <input
                      id="card"
                      name="paymentMethod"
                      type="radio"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-4 w-4 text-udemy-purple focus:ring-udemy-purple border-gray-300"
                    />
                    <label htmlFor="card" className="mr-3 flex items-center">
                      <CreditCardIcon className="h-5 w-5 text-gray-400 ml-2" />
                      بطاقة ائتمان / خصم
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      id="paypal"
                      name="paymentMethod"
                      type="radio"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="h-4 w-4 text-udemy-purple focus:ring-udemy-purple border-gray-300"
                    />
                    <label htmlFor="paypal" className="mr-3">
                      PayPal
                    </label>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        رقم البطاقة *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                        value={formData.cardNumber}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تاريخ الانتهاء *
                        </label>
                        <input
                          type="text"
                          name="expiryDate"
                          placeholder="MM/YY"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                          value={formData.expiryDate}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          name="cvv"
                          placeholder="123"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                          value={formData.cvv}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-primary text-lg py-4 flex items-center justify-center"
              >
                <LockClosedIcon className="h-5 w-5 mr-2" />
                إتمام الدفع - ${total.toFixed(2)}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-6">ملخص الطلب</h2>
              
              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-16 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm line-clamp-2 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-600 mb-1">
                        بواسطة {item.instructor}
                      </p>
                      <div className="flex items-center mb-1">
                        <div className="flex">{renderStars(item.rating)}</div>
                        <span className="text-xs text-gray-600 mr-1">{item.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-udemy-purple">${item.price}</span>
                        <span className="text-xs text-gray-500 line-through">${item.originalPrice}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pt-4 border-t">
                <div className="flex justify-between">
                  <span className="text-gray-600">المجموع الفرعي:</span>
                  <span>${subtotal}</span>
                </div>
                
                <div className="flex justify-between text-green-600">
                  <span>الخصم:</span>
                  <span>-${savings}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">الضريبة:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع:</span>
                    <span className="text-udemy-purple">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              {/* Security Notice */}
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-medium text-green-800">دفع آمن</span>
                </div>
                <p className="text-sm text-green-700">
                  معلوماتك محمية بتشفير SSL 256-bit
                </p>
              </div>
              
              {/* Money Back Guarantee */}
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  ضمان استرداد الأموال خلال 30 يوم
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
