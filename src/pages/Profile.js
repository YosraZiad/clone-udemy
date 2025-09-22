import React, { useState } from 'react';
import { 
  UserIcon,
  CameraIcon,
  PencilIcon,
  KeyIcon,
  BellIcon,
  CreditCardIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'محمد',
    lastName: 'أحمد',
    email: 'mohamed@example.com',
    phone: '+966501234567',
    bio: 'مطور ويب مهتم بتعلم التقنيات الحديثة',
    website: 'https://mohamed-portfolio.com',
    twitter: '@mohamed_dev',
    linkedin: 'mohamed-ahmed',
    country: 'SA',
    language: 'ar'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    emailCourses: true,
    emailPromotions: false,
    emailReminders: true,
    pushNotifications: true,
    smsNotifications: false
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle profile update
    console.log('Updating profile...', formData);
    setIsEditing(false);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    // Handle password change
    console.log('Changing password...');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">الملف الشخصي</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* Profile Picture */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UserIcon className="h-12 w-12 text-gray-600" />
                  </div>
                  <button className="absolute bottom-0 right-0 bg-udemy-purple text-white p-2 rounded-full hover:bg-udemy-purple-dark">
                    <CameraIcon className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="font-semibold text-lg">{formData.firstName} {formData.lastName}</h3>
                <p className="text-gray-600 text-sm">{formData.email}</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {[
                  { id: 'profile', label: 'المعلومات الشخصية', icon: UserIcon },
                  { id: 'password', label: 'تغيير كلمة المرور', icon: KeyIcon },
                  { id: 'notifications', label: 'الإشعارات', icon: BellIcon },
                  { id: 'billing', label: 'الفواتير والدفع', icon: CreditCardIcon },
                  { id: 'privacy', label: 'الخصوصية', icon: GlobeAltIcon }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg ${
                      activeTab === item.id
                        ? 'bg-udemy-purple text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {activeTab === 'profile' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">المعلومات الشخصية</h2>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center text-udemy-purple hover:text-udemy-purple-dark"
                    >
                      <PencilIcon className="h-4 w-4 mr-1" />
                      {isEditing ? 'إلغاء' : 'تعديل'}
                    </button>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الاسم الأول
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          disabled={!isEditing}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                            isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                          }`}
                          value={formData.firstName}
                          onChange={handleChange}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الاسم الأخير
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          disabled={!isEditing}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                            isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                          }`}
                          value={formData.lastName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          البريد الإلكتروني
                        </label>
                        <input
                          type="email"
                          name="email"
                          disabled={!isEditing}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                            isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                          }`}
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          رقم الهاتف
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          disabled={!isEditing}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                            isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                          }`}
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        نبذة شخصية
                      </label>
                      <textarea
                        name="bio"
                        rows={4}
                        disabled={!isEditing}
                        className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                          isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                        }`}
                        value={formData.bio}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الموقع الشخصي
                        </label>
                        <input
                          type="url"
                          name="website"
                          disabled={!isEditing}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                            isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                          }`}
                          value={formData.website}
                          onChange={handleChange}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تويتر
                        </label>
                        <input
                          type="text"
                          name="twitter"
                          disabled={!isEditing}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg ${
                            isEditing ? 'focus:ring-2 focus:ring-udemy-purple focus:border-transparent' : 'bg-gray-50'
                          }`}
                          value={formData.twitter}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {isEditing && (
                      <div className="flex gap-4">
                        <button type="submit" className="btn-primary">
                          حفظ التغييرات
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="btn-secondary"
                        >
                          إلغاء
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              )}

              {activeTab === 'password' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">تغيير كلمة المرور</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="max-w-md">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          كلمة المرور الحالية
                        </label>
                        <input
                          type="password"
                          name="currentPassword"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          كلمة المرور الجديدة
                        </label>
                        <input
                          type="password"
                          name="newPassword"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تأكيد كلمة المرور الجديدة
                        </label>
                        <input
                          type="password"
                          name="confirmPassword"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                        />
                      </div>

                      <button type="submit" className="btn-primary">
                        تغيير كلمة المرور
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">إعدادات الإشعارات</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">إشعارات البريد الإلكتروني</h3>
                      <div className="space-y-3">
                        {[
                          { key: 'emailCourses', label: 'تحديثات الكورسات الجديدة' },
                          { key: 'emailPromotions', label: 'العروض والخصومات' },
                          { key: 'emailReminders', label: 'تذكيرات التعلم' }
                        ].map((item) => (
                          <div key={item.key} className="flex items-center">
                            <input
                              id={item.key}
                              name={item.key}
                              type="checkbox"
                              className="h-4 w-4 text-udemy-purple focus:ring-udemy-purple border-gray-300 rounded"
                              checked={notifications[item.key]}
                              onChange={handleNotificationChange}
                            />
                            <label htmlFor={item.key} className="mr-3 text-sm text-gray-700">
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-4">إشعارات أخرى</h3>
                      <div className="space-y-3">
                        {[
                          { key: 'pushNotifications', label: 'الإشعارات المنبثقة' },
                          { key: 'smsNotifications', label: 'رسائل SMS' }
                        ].map((item) => (
                          <div key={item.key} className="flex items-center">
                            <input
                              id={item.key}
                              name={item.key}
                              type="checkbox"
                              className="h-4 w-4 text-udemy-purple focus:ring-udemy-purple border-gray-300 rounded"
                              checked={notifications[item.key]}
                              onChange={handleNotificationChange}
                            />
                            <label htmlFor={item.key} className="mr-3 text-sm text-gray-700">
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="btn-primary">
                      حفظ الإعدادات
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'billing' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">الفواتير والدفع</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">طرق الدفع</h3>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600">لم تقم بإضافة أي طريقة دفع بعد</p>
                        <button className="mt-2 text-udemy-purple hover:text-udemy-purple-dark">
                          إضافة بطاقة ائتمان
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-4">تاريخ المشتريات</h3>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600">لا توجد مشتريات سابقة</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'privacy' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">إعدادات الخصوصية</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">ظهور الملف الشخصي</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <input
                            id="public"
                            name="profileVisibility"
                            type="radio"
                            value="public"
                            className="h-4 w-4 text-udemy-purple focus:ring-udemy-purple border-gray-300"
                          />
                          <label htmlFor="public" className="mr-3 text-sm text-gray-700">
                            عام - يمكن للجميع رؤية ملفي الشخصي
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            id="private"
                            name="profileVisibility"
                            type="radio"
                            value="private"
                            className="h-4 w-4 text-udemy-purple focus:ring-udemy-purple border-gray-300"
                          />
                          <label htmlFor="private" className="mr-3 text-sm text-gray-700">
                            خاص - ملفي الشخصي مخفي
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-4 text-red-600">منطقة الخطر</h3>
                      <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                        <p className="text-red-700 mb-4">
                          حذف الحساب سيؤدي إلى فقدان جميع بياناتك ولا يمكن التراجع عن هذا الإجراء
                        </p>
                        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                          حذف الحساب
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
