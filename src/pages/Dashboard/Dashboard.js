import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpenIcon,
  ClockIcon,
  StarIcon,
  TrophyIcon,
  PlayIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('courses');

  // Sample student data
  const studentData = {
    name: 'محمد أحمد',
    enrolledCourses: 8,
    completedCourses: 3,
    totalHours: 45,
    certificates: 3,
    enrolledCoursesList: [
      {
        id: 1,
        title: 'تطوير تطبيقات الويب باستخدام React',
        instructor: 'أحمد محمد',
        progress: 75,
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop',
        totalLessons: 45,
        completedLessons: 34,
        lastAccessed: '2024/01/20',
        rating: 4.8
      },
      {
        id: 2,
        title: 'أساسيات التصميم الجرافيكي',
        instructor: 'سارة أحمد',
        progress: 100,
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop',
        totalLessons: 30,
        completedLessons: 30,
        lastAccessed: '2024/01/18',
        rating: 4.9,
        completed: true,
        certificateUrl: '#'
      },
      {
        id: 3,
        title: 'التسويق الرقمي الشامل',
        instructor: 'محمد علي',
        progress: 45,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
        totalLessons: 50,
        completedLessons: 23,
        lastAccessed: '2024/01/15',
        rating: 4.7
      }
    ],
    recentActivity: [
      { type: 'lesson', message: 'أكملت درس "مقدمة في React Hooks"', time: 'منذ ساعتين', course: 'React' },
      { type: 'certificate', message: 'حصلت على شهادة في التصميم الجرافيكي', time: 'أمس', course: 'التصميم' },
      { type: 'enrollment', message: 'انضممت إلى كورس جديد', time: 'منذ 3 أيام', course: 'التسويق الرقمي' }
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
              <p className="text-gray-600">مرحباً {studentData.name}</p>
            </div>
            <Link to="/courses" className="btn-primary">
              تصفح الكورسات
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
                <BookOpenIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">الكورسات المسجلة</p>
                <p className="text-2xl font-bold text-gray-900">{studentData.enrolledCourses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">الكورسات المكتملة</p>
                <p className="text-2xl font-bold text-gray-900">{studentData.completedCourses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ClockIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">ساعات التعلم</p>
                <p className="text-2xl font-bold text-gray-900">{studentData.totalHours}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrophyIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">الشهادات</p>
                <p className="text-2xl font-bold text-gray-900">{studentData.certificates}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'courses', label: 'كورساتي' },
                { id: 'activity', label: 'النشاط الأخير' },
                { id: 'certificates', label: 'الشهادات' },
                { id: 'wishlist', label: 'قائمة الأمنيات' }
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
            {activeTab === 'courses' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">الكورسات المسجلة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {studentData.enrolledCoursesList.map((course) => (
                    <div key={course.id} className="bg-gray-50 rounded-lg overflow-hidden">
                      <div className="relative">
                        <img 
                          src={course.image} 
                          alt={course.title}
                          className="w-full h-40 object-cover"
                        />
                        {course.completed && (
                          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
                            مكتمل
                          </div>
                        )}
                        <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-30 transition-opacity">
                          <PlayIcon className="h-12 w-12 text-white" />
                        </button>
                      </div>
                      
                      <div className="p-4">
                        <h4 className="font-semibold text-lg mb-2 line-clamp-2">{course.title}</h4>
                        <p className="text-gray-600 text-sm mb-3">بواسطة {course.instructor}</p>
                        
                        <div className="flex items-center mb-3">
                          <div className="flex">{renderStars(course.rating)}</div>
                          <span className="text-sm font-medium mr-1">{course.rating}</span>
                        </div>
                        
                        <div className="mb-3">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>{course.completedLessons} من {course.totalLessons} درس</span>
                            <span>{course.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-udemy-purple h-2 rounded-full" 
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-500">
                            آخر وصول: {course.lastAccessed}
                          </span>
                          {course.completed && course.certificateUrl && (
                            <Link 
                              to={course.certificateUrl}
                              className="text-xs text-udemy-purple hover:text-udemy-purple-dark font-medium"
                            >
                              عرض الشهادة
                            </Link>
                          )}
                        </div>
                        
                        <Link 
                          to={`/course/${course.id}/learn`}
                          className="mt-3 w-full btn-primary text-center block"
                        >
                          {course.completed ? 'مراجعة الكورس' : 'متابعة التعلم'}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">النشاط الأخير</h3>
                <div className="space-y-4">
                  {studentData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-udemy-purple rounded-full flex items-center justify-center">
                          {activity.type === 'lesson' && <BookOpenIcon className="h-4 w-4 text-white" />}
                          {activity.type === 'certificate' && <TrophyIcon className="h-4 w-4 text-white" />}
                          {activity.type === 'enrollment' && <CheckCircleIcon className="h-4 w-4 text-white" />}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <span>{activity.time}</span>
                          <span className="mx-2">•</span>
                          <span>{activity.course}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'certificates' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">شهاداتي</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {studentData.enrolledCoursesList
                    .filter(course => course.completed)
                    .map((course) => (
                    <div key={course.id} className="bg-gradient-to-br from-udemy-purple to-udemy-purple-dark text-white rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <TrophyIcon className="h-8 w-8" />
                        <span className="text-sm opacity-75">شهادة إتمام</span>
                      </div>
                      <h4 className="font-semibold mb-2">{course.title}</h4>
                      <p className="text-sm opacity-75 mb-4">بواسطة {course.instructor}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs opacity-75">تاريخ الإتمام: {course.lastAccessed}</span>
                        <Link 
                          to={course.certificateUrl || '#'}
                          className="text-xs bg-white text-udemy-purple px-3 py-1 rounded font-medium hover:bg-gray-100"
                        >
                          تحميل
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">قائمة الأمنيات</h3>
                <div className="text-center py-12">
                  <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6">
                    <BookOpenIcon className="w-12 h-12 text-gray-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">قائمة الأمنيات فارغة</h4>
                  <p className="text-gray-600 mb-6">لم تقم بإضافة أي كورسات إلى قائمة الأمنيات بعد</p>
                  <Link to="/courses" className="btn-primary">
                    تصفح الكورسات
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
