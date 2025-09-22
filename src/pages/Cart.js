import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrashIcon, 
  HeartIcon,
  StarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Cart = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      title: 'تطوير تطبيقات الويب باستخدام React',
      instructor: 'أحمد محمد',
      rating: 4.8,
      reviewsCount: 1250,
      price: 199,
      originalPrice: 299,
      image: 'https://via.placeholder.com/150x100/5624d0/ffffff?text=React',
      duration: '12 ساعة'
    },
    {
      id: 2,
      title: 'أساسيات التصميم الجرافيكي',
      instructor: 'سارة أحمد',
      rating: 4.9,
      reviewsCount: 890,
      price: 149,
      originalPrice: 249,
      image: 'https://via.placeholder.com/150x100/ec5252/ffffff?text=Design',
      duration: '8 ساعات'
    },
    {
      id: 3,
      title: 'التسويق الرقمي الشامل',
      instructor: 'محمد علي',
      rating: 4.7,
      reviewsCount: 650,
      price: 179,
      originalPrice: 279,
      image: 'https://via.placeholder.com/150x100/1c1d1f/ffffff?text=Marketing',
      duration: '15 ساعة'
    }
  ]);

  const moveToWishlist = (itemId) => {
    setItems(items.filter(item => item.id !== itemId));
    // Here you would typically add to wishlist API call
    console.log(`Moved item ${itemId} to wishlist`);
  };

  const removeFromCart = (itemId) => {
    setItems(items.filter(item => item.id !== itemId));
    console.log(`Removed item ${itemId} from cart`);
  };

  const cartItems = items;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + item.originalPrice, 0);
  const savings = originalTotal - subtotal;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <StarIcon
        key={index}
        className={`h-4 w-4 ${index < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6m0 0L4 5M7 13h10m0 0l1.5 6" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">سلة التسوق فارغة</h2>
            <p className="text-gray-600 mb-8">لم تقم بإضافة أي كورسات إلى سلة التسوق بعد</p>
            <Link to="/courses" className="btn-primary">
              تصفح الكورسات
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">سلة التسوق</h1>
          <p className="text-gray-600 mt-2">{cartItems.length} كورس في السلة</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full sm:w-32 h-24 object-cover rounded-lg"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                          {item.title}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-2">
                          بواسطة {item.instructor}
                        </p>
                        
                        <div className="flex items-center gap-4 mb-2">
                          <div className="flex items-center">
                            <div className="flex">{renderStars(item.rating)}</div>
                            <span className="text-sm font-medium mr-1">{item.rating}</span>
                            <span className="text-xs text-gray-500 mr-1">({item.reviewsCount})</span>
                          </div>
                          
                          <div className="flex items-center text-sm text-gray-600">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            {item.duration}
                          </div>
                          
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            {item.level}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-udemy-purple">${item.price}</span>
                            <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => moveToWishlist(item.id)}
                              className="flex items-center gap-1 text-sm text-gray-600 hover:text-udemy-purple"
                            >
                              <HeartIcon className="h-4 w-4" />
                              حفظ للمفضلة
                            </button>
                            
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                            >
                              <TrashIcon className="h-4 w-4" />
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-6">ملخص الطلب</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">المجموع الفرعي:</span>
                  <span className="font-semibold">${originalTotal}</span>
                </div>
                
                <div className="flex justify-between text-green-600">
                  <span>الخصم:</span>
                  <span>-${savings}</span>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع:</span>
                    <span className="text-udemy-purple">${subtotal}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <Link 
                  to="/checkout"
                  className="w-full btn-primary text-center block"
                >
                  إتمام الشراء
                </Link>
                
                <Link 
                  to="/courses"
                  className="w-full btn-secondary text-center block"
                >
                  متابعة التسوق
                </Link>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <h3 className="font-semibold text-yellow-800 mb-2">💰 وفر أكثر!</h3>
                <p className="text-sm text-yellow-700">
                  احصل على خصم إضافي 10% عند شراء 3 كورسات أو أكثر
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
