import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  PlayIcon,
  StarIcon,
  UserGroupIcon,
  ClockIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  CheckIcon,
  HeartIcon,
  ShareIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const CourseDetail = () => {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Sample course data
  const course = {
    id: 1,
    title: 'تطوير تطبيقات الويب باستخدام React و Node.js',
    instructor: {
      name: 'أحمد محمد',
      bio: 'مطور full-stack مع خبرة 8 سنوات في تطوير تطبيقات الويب',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      courses: 12,
      students: 45000,
      rating: 4.8
    },
    rating: 4.8,
    students: 15420,
    price: 199,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80',
    level: 'متوسط',
    duration: '12 ساعة',
    lessons: 45,
    language: 'العربية',
    lastUpdated: '2024/01/15',
    description: 'تعلم تطوير تطبيقات الويب الحديثة باستخدام React للواجهة الأمامية و Node.js للخادم. ستتعلم كيفية بناء تطبيقات ويب تفاعلية وسريعة مع أفضل الممارسات في التطوير.',
    whatYouWillLearn: [
      'أساسيات React وإدارة الحالة',
      'تطوير APIs باستخدام Node.js و Express',
      'التعامل مع قواعد البيانات MongoDB',
      'المصادقة والتخويل JWT',
      'نشر التطبيقات على الخوادم السحابية',
      'أفضل الممارسات في تطوير الويب'
    ],
    requirements: [
      'معرفة أساسية بـ HTML و CSS و JavaScript',
      'فهم مبادئ البرمجة الأساسية',
      'جهاز كمبيوتر مع إمكانية تثبيت البرامج'
    ],
    targetAudience: [
      'المطورين المبتدئين الذين يريدون تعلم React',
      'مطوري الواجهات الأمامية الذين يريدون تعلم Backend',
      'الطلاب الذين يريدون بناء مشاريع حقيقية'
    ],
    curriculum: [
      {
        title: 'مقدمة في React',
        lessons: 8,
        duration: '2 ساعة',
        items: [
          { title: 'ما هو React؟', duration: '15 دقيقة', type: 'video', preview: true },
          { title: 'إعداد بيئة التطوير', duration: '20 دقيقة', type: 'video' },
          { title: 'مكونات React الأساسية', duration: '25 دقيقة', type: 'video' },
          { title: 'JSX والتعبيرات', duration: '18 دقيقة', type: 'video' }
        ]
      },
      {
        title: 'إدارة الحالة والأحداث',
        lessons: 6,
        duration: '1.5 ساعة',
        items: [
          { title: 'useState Hook', duration: '22 دقيقة', type: 'video' },
          { title: 'التعامل مع الأحداث', duration: '18 دقيقة', type: 'video' },
          { title: 'تمرير البيانات بين المكونات', duration: '25 دقيقة', type: 'video' }
        ]
      },
      {
        title: 'Node.js و Express',
        lessons: 10,
        duration: '3 ساعات',
        items: [
          { title: 'مقدمة في Node.js', duration: '20 دقيقة', type: 'video' },
          { title: 'إنشاء خادم Express', duration: '25 دقيقة', type: 'video' },
          { title: 'Routing و Middleware', duration: '30 دقيقة', type: 'video' }
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        user: 'محمد أحمد',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50&q=80',
        rating: 5,
        date: '2024/01/10',
        comment: 'دورة ممتازة وشرح واضح جداً. استفدت كثيراً من المشاريع العملية.'
      },
      {
        id: 2,
        user: 'فاطمة علي',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50&q=80',
        rating: 4,
        date: '2024/01/08',
        comment: 'محتوى قيم ومفيد، لكن كنت أتمنى المزيد من التمارين.'
      }
    ]
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <StarIconSolid
        key={index}
        className={`h-4 w-4 ${index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <nav className="text-sm mb-4">
                <Link to="/courses" className="text-gray-300 hover:text-white">
                  الكورسات
                </Link>
                <span className="mx-2 text-gray-500">›</span>
                <span className="text-gray-300">{course.category}</span>
              </nav>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                {course.title}
              </h1>
              
              <p className="text-xl text-gray-300 mb-6">
                {course.subtitle}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center">
                  <div className="flex">{renderStars(course.rating)}</div>
                  <span className="mr-2 font-semibold">{course.rating}</span>
                  <span className="text-gray-300">({course.reviewsCount} تقييم)</span>
                </div>
                
                <div className="flex items-center">
                  <UserGroupIcon className="h-5 w-5 text-gray-300 mr-1" />
                  <span>{course.students.toLocaleString()} طالب</span>
                </div>
                
                <div className="flex items-center">
                  <ClockIcon className="h-5 w-5 text-gray-300 mr-1" />
                  <span>{course.duration}</span>
                </div>
                
                <div className="flex items-center">
                  <GlobeAltIcon className="h-5 w-5 text-gray-300 mr-1" />
                  <span>{course.language}</span>
                </div>
                
                <div className="flex items-center">
                  <AcademicCapIcon className="h-5 w-5 text-gray-300 mr-1" />
                  <span>{course.level}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <img 
                  src={course.instructor.image} 
                  alt={course.instructor.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold">بواسطة {course.instructor.name}</p>
                  <p className="text-gray-300 text-sm">{course.instructor.bio}</p>
                </div>
              </div>
            </div>
            
            {/* Course Preview Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                <div className="relative mb-4">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg hover:bg-opacity-40 transition-opacity">
                    <PlayIcon className="h-16 w-16 text-white" />
                  </button>
                </div>
                
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-3xl font-bold text-udemy-purple">${course.price}</span>
                    <span className="text-lg text-gray-500 line-through">${course.originalPrice}</span>
                  </div>
                  <p className="text-sm text-gray-600">آخر تحديث: {course.lastUpdated}</p>
                </div>
                
                <div className="space-y-3">
                  <button className="w-full btn-primary text-lg py-3">
                    اشترك في الكورس
                  </button>
                  
                  <button className="w-full btn-secondary">
                    إضافة إلى السلة
                  </button>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 border rounded-lg transition-colors ${
                        isWishlisted 
                          ? 'bg-red-50 border-red-200 text-red-600' 
                          : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <HeartIcon className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                      قائمة الأمنيات
                    </button>
                    
                    <button className="flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50">
                      <ShareIcon className="h-5 w-5" />
                      مشاركة
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm mb-6">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'overview', label: 'نظرة عامة' },
                    { id: 'curriculum', label: 'المنهج' },
                    { id: 'instructor', label: 'المدرب' },
                    { id: 'reviews', label: 'التقييمات' }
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
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">وصف الكورس</h3>
                      <p className="text-gray-700 leading-relaxed">{course.description}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-4">ما ستتعلمه</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {course.whatYouWillLearn.map((item, index) => (
                          <div key={index} className="flex items-start">
                            <CheckIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-4">المتطلبات</h3>
                      <ul className="space-y-2">
                        {course.requirements.map((req, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-gray-400 mr-2">•</span>
                            <span className="text-gray-700">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-4">الجمهور المستهدف</h3>
                      <ul className="space-y-2">
                        {course.targetAudience.map((audience, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-gray-400 mr-2">•</span>
                            <span className="text-gray-700">{audience}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                
                {activeTab === 'curriculum' && (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">محتوى الكورس</h3>
                    <div className="space-y-4">
                      {course.curriculum.map((section, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg">
                          <div className="bg-gray-50 px-4 py-3 flex justify-between items-center">
                            <h4 className="font-semibold">{section.title}</h4>
                            <div className="text-sm text-gray-600">
                              {section.lessons} دروس • {section.duration}
                            </div>
                          </div>
                          <div className="divide-y divide-gray-200">
                            {section.items.map((item, itemIndex) => (
                              <div key={itemIndex} className="px-4 py-3 flex justify-between items-center">
                                <div className="flex items-center">
                                  <PlayIcon className="h-4 w-4 text-gray-400 mr-2" />
                                  <span className="text-gray-700">{item.title}</span>
                                  {item.preview && (
                                    <span className="mr-2 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                      معاينة
                                    </span>
                                  )}
                                </div>
                                <span className="text-sm text-gray-500">{item.duration}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === 'instructor' && (
                  <div>
                    <div className="flex items-start gap-6">
                      <img 
                        src={course.instructor.image} 
                        alt={course.instructor.name}
                        className="w-24 h-24 rounded-full"
                      />
                      <div>
                        <h3 className="text-2xl font-semibold mb-2">{course.instructor.name}</h3>
                        <p className="text-gray-600 mb-4">{course.instructor.title}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-udemy-purple">{course.instructor.rating}</div>
                            <div className="text-sm text-gray-600">تقييم المدرب</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-udemy-purple">{course.instructor.students.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">طالب</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-udemy-purple">{course.instructor.courses}</div>
                            <div className="text-sm text-gray-600">كورس</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'reviews' && (
                  <div>
                    <div className="mb-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl font-bold text-udemy-purple">{course.rating}</div>
                        <div>
                          <div className="flex">{renderStars(course.rating)}</div>
                          <div className="text-gray-600">{course.reviewsCount} تقييم</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {course.reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 pb-6">
                          <div className="flex items-start gap-4">
                            <img 
                              src={review.avatar} 
                              alt={review.user}
                              className="w-12 h-12 rounded-full"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold">{review.user}</h4>
                                <div className="flex">{renderStars(review.rating)}</div>
                                <span className="text-sm text-gray-500">{review.date}</span>
                              </div>
                              <p className="text-gray-700">{review.comment}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Sidebar - Related Courses */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">كورسات ذات صلة</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3">
                    <img 
                      src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=60&q=80`}
                      alt="Course"
                      className="w-20 h-15 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm mb-1 line-clamp-2">
                        كورس تطوير تطبيقات الجوال {i}
                      </h4>
                      <p className="text-xs text-gray-600">أحمد محمد</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="flex">{renderStars(4.5)}</div>
                        <span className="text-xs text-gray-600">(120)</span>
                      </div>
                      <p className="text-sm font-semibold text-udemy-purple">$99</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
