import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ChartBarIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  StarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const InstructorDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Sample instructor data
  const instructorData = {
    name: 'أحمد محمد',
    totalCourses: 12,
    totalStudents: 25000,
    totalEarnings: 45000,
    averageRating: 4.8,
    courses: [
      {
        id: 1,
        title: 'تطوير تطبيقات الويب باستخدام React',
        students: 15420,
        rating: 4.8,
        reviews: 1250,
        earnings: 18500,
        status: 'published',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop',
        lastUpdated: '2024/01/15'
      },
      {
        id: 2,
        title: 'أساسيات JavaScript الحديث',
        students: 8930,
        rating: 4.9,
        reviews: 890,
        earnings: 12300,
        status: 'published',
        image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop',
        lastUpdated: '2024/01/10'
      },
      {
        id: 3,
        title: 'Node.js للمبتدئين',
        students: 650,
        rating: 4.6,
        reviews: 45,
        earnings: 980,
        status: 'draft',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop',
        lastUpdated: '2024/01/20'
      }
    ],
    recentActivity: [
      { type: 'enrollment', message: 'طالب جديد انضم إلى كورس React', time: 'منذ ساعتين' },
      { type: 'review', message: 'تقييم جديد 5 نجوم على كورس JavaScript', time: 'منذ 4 ساعات' },
      { type: 'earning', message: 'تم إضافة $150 إلى أرباحك', time: 'أمس' },
      { type: 'question', message: 'سؤال جديد في كورس Node.js', time: 'منذ يومين' }
    ]
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <StarIcon
        key={index}
        className={`h-4 w-4 ${index < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-blue-100 text-blue-800',
      rejected: 'bg-red-100 text-red-800'
    };
    
    const statusLabels = {
      published: 'منشور',
      draft: 'مسودة',
      pending: 'قيد المراجعة',
      rejected: 'مرفوض'
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}>
        {statusLabels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">لوحة تحكم المدرب</h1>
              <p className="text-gray-600">مرحباً {instructorData.name}</p>
            </div>
            <Link to="/instructor/course/new" className="btn-primary">
              <PlusIcon className="h-5 w-5 mr-2" />
              إنشاء كورس جديد
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">إجمالي الكورسات</p>
                <p className="text-2xl font-bold text-gray-900">{instructorData.totalCourses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UserGroupIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">إجمالي الطلاب</p>
                <p className="text-2xl font-bold text-gray-900">{instructorData.totalStudents.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CurrencyDollarIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">إجمالي الأرباح</p>
                <p className="text-2xl font-bold text-gray-900">${instructorData.totalEarnings.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <StarIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">متوسط التقييم</p>
                <p className="text-2xl font-bold text-gray-900">{instructorData.averageRating}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'نظرة عامة' },
                { id: 'courses', label: 'الكورسات' },
                { id: 'analytics', label: 'التحليلات' },
                { id: 'earnings', label: 'الأرباح' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-udemy-purple text-udemy-purple'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="lg:col-span-2">
                  <h3 className="text-lg font-semibold mb-4">النشاط الأخير</h3>
                  <div className="space-y-4">
                    {instructorData.recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-udemy-purple rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900">{activity.message}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">إجراءات سريعة</h3>
                  <div className="space-y-3">
                    <Link to="/instructor/course/new" className="block w-full btn-primary text-center">
                      إنشاء كورس جديد
                    </Link>
                    <Link to="/instructor/analytics" className="block w-full btn-secondary text-center">
                      عرض التحليلات
                    </Link>
                    <Link to="/instructor/earnings" className="block w-full btn-secondary text-center">
                      تقرير الأرباح
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">كورساتي</h3>
                  <Link to="/instructor/course/new" className="btn-primary">
                    <PlusIcon className="h-4 w-4 mr-2" />
                    كورس جديد
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          الكورس
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          الطلاب
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          التقييم
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          الأرباح
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          الحالة
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          الإجراءات
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {instructorData.courses.map((course) => (
                        <tr key={course.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img 
                                src={course.image} 
                                alt={course.title}
                                className="w-16 h-12 object-cover rounded mr-4"
                              />
                              <div>
                                <div className="text-sm font-medium text-gray-900 line-clamp-1">
                                  {course.title}
                                </div>
                                <div className="text-sm text-gray-500">
                                  آخر تحديث: {course.lastUpdated}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {course.students.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex">{renderStars(course.rating)}</div>
                              <span className="mr-1 text-sm">{course.rating}</span>
                              <span className="text-xs text-gray-500 mr-1">({course.reviews})</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ${course.earnings.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(course.status)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-900">
                                <EyeIcon className="h-4 w-4" />
                              </button>
                              <button className="text-green-600 hover:text-green-900">
                                <PencilIcon className="h-4 w-4" />
                              </button>
                              <button className="text-red-600 hover:text-red-900">
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">تحليلات الأداء</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-4">الطلاب الجدد هذا الشهر</h4>
                    <div className="text-3xl font-bold text-udemy-purple mb-2">+1,234</div>
                    <div className="text-sm text-green-600">+15% من الشهر الماضي</div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-4">معدل إكمال الكورسات</h4>
                    <div className="text-3xl font-bold text-udemy-purple mb-2">78%</div>
                    <div className="text-sm text-green-600">+5% من الشهر الماضي</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'earnings' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">تقرير الأرباح</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-2">أرباح هذا الشهر</h4>
                    <div className="text-2xl font-bold text-udemy-purple">$3,450</div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-2">الأرباح المعلقة</h4>
                    <div className="text-2xl font-bold text-yellow-600">$1,200</div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold mb-2">إجمالي الأرباح</h4>
                    <div className="text-2xl font-bold text-green-600">$45,000</div>
                  </div>
                </div>
                
                <button className="btn-primary">
                  طلب سحب الأرباح
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
