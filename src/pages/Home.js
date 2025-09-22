import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PlayIcon, 
  StarIcon, 
  UserGroupIcon,
  AcademicCapIcon,
  ClockIcon
} from '@heroicons/react/24/solid';

const Home = () => {
  // Sample data for featured courses
  const featuredCourses = [
    {
      id: 1,
      title: 'تطوير تطبيقات الويب باستخدام React',
      instructor: 'أحمد محمد',
      rating: 4.8,
      students: 15420,
      price: 199,
      originalPrice: 299,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      level: 'متوسط',
      duration: '12 ساعة'
    },
    {
      id: 2,
      title: 'أساسيات التصميم الجرافيكي',
      instructor: 'سارة أحمد',
      rating: 4.9,
      students: 8930,
      price: 149,
      originalPrice: 249,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      level: 'مبتدئ',
      duration: '8 ساعات'
    },
    {
      id: 3,
      title: 'التسويق الرقمي الشامل',
      instructor: 'محمد علي',
      rating: 4.7,
      students: 12340,
      price: 179,
      originalPrice: 279,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      level: 'متقدم',
      duration: '15 ساعة'
    },
    {
      id: 4,
      title: 'تطوير تطبيقات الجوال بـ Flutter',
      instructor: 'فاطمة حسن',
      rating: 4.6,
      students: 9870,
      price: 229,
      originalPrice: 329,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      level: 'متوسط',
      duration: '20 ساعة'
    }
  ];

  const categories = [
    { name: 'البرمجة', icon: '💻', courses: 1250 },
    { name: 'التصميم', icon: '🎨', courses: 890 },
    { name: 'التسويق', icon: '📈', courses: 650 },
    { name: 'الأعمال', icon: '💼', courses: 720 },
    { name: 'التصوير', icon: '📷', courses: 430 },
    { name: 'الموسيقى', icon: '🎵', courses: 380 },
    { name: 'اللياقة', icon: '💪', courses: 290 },
    { name: 'الطبخ', icon: '👨‍🍳', courses: 210 }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-udemy-purple to-udemy-purple-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                تعلم مهارات جديدة
                <span className="block text-yellow-300">في أي وقت وأي مكان</span>
              </h1>
              <p className="text-xl mb-8 text-gray-100">
                اكتشف آلاف الكورسات عالية الجودة من أفضل المدربين في العالم العربي
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="btn-primary bg-white text-udemy-purple hover:bg-gray-100 text-lg px-8 py-4">
                  ابدأ التعلم الآن
                </Link>
                <Link to="/instructor" className="btn-secondary border-white text-white hover:bg-white hover:text-udemy-purple text-lg px-8 py-4">
                  كن مدرساً
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Online Learning" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-udemy-purple mb-2">50K+</div>
              <div className="text-gray-600">طالب مسجل</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-udemy-purple mb-2">5K+</div>
              <div className="text-gray-600">كورس متاح</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-udemy-purple mb-2">500+</div>
              <div className="text-gray-600">مدرب خبير</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-udemy-purple mb-2">95%</div>
              <div className="text-gray-600">رضا الطلاب</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">الكورسات المميزة</h2>
            <p className="text-xl text-gray-600">اختر من أفضل الكورسات المتاحة</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="relative">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-udemy-purple text-white px-2 py-1 rounded text-sm">
                    {course.level}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">بواسطة {course.instructor}</p>
                  
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium mr-1">{course.rating}</span>
                    </div>
                    <div className="flex items-center mr-4">
                      <UserGroupIcon className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-600">{course.students.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-sm text-gray-600">{course.duration}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-lg font-bold text-udemy-purple">${course.price}</span>
                      <span className="text-sm text-gray-500 line-through mr-2">${course.originalPrice}</span>
                    </div>
                    <Link 
                      to={`/course/${course.id}`}
                      className="text-udemy-purple hover:text-udemy-purple-dark font-medium text-sm"
                    >
                      عرض التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/courses" className="btn-primary">
              عرض جميع الكورسات
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">تصفح حسب الفئة</h2>
            <p className="text-xl text-gray-600">اختر المجال الذي يهمك</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/courses?category=${category.name}`}
                className="bg-gray-50 hover:bg-gray-100 rounded-lg p-6 text-center transition-colors duration-200"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                <p className="text-gray-600 text-sm">{category.courses} كورس</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-udemy-purple text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">هل أنت مستعد لبدء رحلة التعلم؟</h2>
          <p className="text-xl mb-8 text-gray-100">
            انضم إلى آلاف الطلاب الذين يطورون مهاراتهم يومياً
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary bg-white text-udemy-purple hover:bg-gray-100">
              إنشاء حساب مجاني
            </Link>
            <Link to="/courses" className="btn-secondary border-white text-white hover:bg-white hover:text-udemy-purple">
              تصفح الكورسات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
