import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FunnelIcon, 
  MagnifyingGlassIcon,
  StarIcon,
  UserGroupIcon,
  ClockIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [sortBy, setSortBy] = useState('popularity');

  // Sample courses data
  const courses = [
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
      duration: '12 ساعة',
      category: 'البرمجة'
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
      duration: '8 ساعات',
      category: 'التصميم'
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
      duration: '15 ساعة',
      category: 'التسويق'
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
      duration: '20 ساعة',
      category: 'البرمجة'
    },
    {
      id: 5,
      title: 'إدارة الأعمال والقيادة الفعالة',
      instructor: 'خالد عبدالله',
      rating: 4.5,
      students: 7650,
      price: 159,
      originalPrice: 259,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      level: 'متوسط',
      duration: '10 ساعات',
      category: 'الأعمال'
    },
    {
      id: 6,
      title: 'التصوير الفوتوغرافي الاحترافي',
      instructor: 'نور الدين',
      rating: 4.8,
      students: 6420,
      price: 139,
      originalPrice: 239,
      image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      level: 'مبتدئ',
      duration: '6 ساعات',
      category: 'التصميم'
    }
  ];

  const categories = ['البرمجة', 'التصميم', 'التسويق', 'الأعمال', 'التصوير', 'الموسيقى'];
  const levels = ['مبتدئ', 'متوسط', 'متقدم'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">جميع الكورسات</h1>
          <p className="text-gray-600">اكتشف آلاف الكورسات في مختلف المجالات</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <div className="flex items-center mb-6">
                <FunnelIcon className="h-5 w-5 text-gray-500 mr-2" />
                <h2 className="text-lg font-semibold">فلترة النتائج</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  البحث
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث في الكورسات..."
                    className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الفئة
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">جميع الفئات</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  المستوى
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  <option value="">جميع المستويات</option>
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  السعر
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  <option value="">جميع الأسعار</option>
                  <option value="free">مجاني</option>
                  <option value="0-100">أقل من $100</option>
                  <option value="100-200">$100 - $200</option>
                  <option value="200+">أكثر من $200</option>
                </select>
              </div>

              <button className="w-full btn-primary">
                تطبيق الفلاتر
              </button>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="lg:w-3/4">
            {/* Sort Options */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-gray-600">
                  عرض {courses.length} كورس
                </div>
                <div className="flex items-center gap-2">
                  <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-500" />
                  <select
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-udemy-purple focus:border-transparent"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popularity">الأكثر شعبية</option>
                    <option value="rating">الأعلى تقييماً</option>
                    <option value="newest">الأحدث</option>
                    <option value="price-low">السعر: من الأقل للأعلى</option>
                    <option value="price-high">السعر: من الأعلى للأقل</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {courses.map((course) => (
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
                    <div className="text-xs text-udemy-purple font-medium mb-2">
                      {course.category}
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 leading-tight">
                      {course.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {course.description}
                    </p>
                    
                    <p className="text-gray-600 text-sm mb-3">
                      بواسطة {course.instructor}
                    </p>
                    
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium mr-1">{course.rating}</span>
                        <span className="text-xs text-gray-500 mr-1">({course.reviewsCount})</span>
                      </div>
                      <div className="flex items-center mr-4">
                        <UserGroupIcon className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-600">{course.students.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center mb-4">
                      <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-600">{course.duration}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-lg font-bold text-udemy-purple">${course.price}</span>
                        {course.originalPrice && (
                          <span className="text-sm text-gray-500 line-through mr-2">
                            ${course.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4 flex gap-2">
                      <Link 
                        to={`/course/${course.id}`}
                        className="flex-1 btn-primary text-center text-sm py-2"
                      >
                        عرض التفاصيل
                      </Link>
                      <button className="btn-secondary text-sm py-2 px-4">
                        إضافة للسلة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="px-3 py-2 text-sm text-gray-500 hover:text-udemy-purple">
                  السابق
                </button>
                <button className="px-3 py-2 text-sm bg-udemy-purple text-white rounded">
                  1
                </button>
                <button className="px-3 py-2 text-sm text-gray-500 hover:text-udemy-purple">
                  2
                </button>
                <button className="px-3 py-2 text-sm text-gray-500 hover:text-udemy-purple">
                  3
                </button>
                <button className="px-3 py-2 text-sm text-gray-500 hover:text-udemy-purple">
                  التالي
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
