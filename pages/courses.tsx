import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface Course {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  image: string;
  color: string;
}

export default function CoursesPage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  const courses: Course[] = [
    {
      id: 'fractions',
      title: 'Fractions Mastery',
      description: 'Learn to add, subtract, multiply, and divide fractions with confidence',
      subject: 'Mathematics',
      difficulty: 'Beginner',
      duration: '2-3 weeks',
      progress: 0,
      totalLessons: 12,
      completedLessons: 0,
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=250&fit=crop&crop=center',
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 'algebra-basics',
      title: 'Algebra Fundamentals',
      description: 'Master the basics of algebraic expressions and equations',
      subject: 'Mathematics',
      difficulty: 'Intermediate',
      duration: '3-4 weeks',
      progress: 0,
      totalLessons: 15,
      completedLessons: 0,
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop&crop=center',
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'geometry-shapes',
      title: 'Geometric Shapes & Properties',
      description: 'Explore the world of shapes, angles, and spatial relationships',
      subject: 'Mathematics',
      difficulty: 'Beginner',
      duration: '2-3 weeks',
      progress: 0,
      totalLessons: 10,
      completedLessons: 0,
      image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=400&h=250&fit=crop&crop=center',
      color: 'from-orange-500 to-red-600'
    },
    {
      id: 'physics-motion',
      title: 'Physics: Motion & Forces',
      description: 'Understand the fundamental concepts of motion and forces',
      subject: 'Physics',
      difficulty: 'Intermediate',
      duration: '4-5 weeks',
      progress: 0,
      totalLessons: 18,
      completedLessons: 0,
      image: 'https://images.unsplash.com/photo-1635070041408-e94f2f6d7a47?w=400&h=250&fit=crop&crop=center',
      color: 'from-indigo-500 to-blue-600'
    },
    {
      id: 'chemistry-basics',
      title: 'Chemistry Basics',
      description: 'Discover atoms, molecules, and chemical reactions',
      subject: 'Chemistry',
      difficulty: 'Beginner',
      duration: '3-4 weeks',
      progress: 0,
      totalLessons: 14,
      completedLessons: 0,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=250&fit=crop&crop=center',
      color: 'from-pink-500 to-purple-600'
    },
    {
      id: 'biology-cells',
      title: 'Biology: Cell Structure',
      description: 'Learn about the building blocks of life - cells and their functions',
      subject: 'Biology',
      difficulty: 'Beginner',
      duration: '2-3 weeks',
      progress: 0,
      totalLessons: 11,
      completedLessons: 0,
      image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=250&fit=crop&crop=center',
      color: 'from-emerald-500 to-green-600'
    }
  ];

  const handleCourseClick = (courseId: string) => {
    // Redirect to course-specific test page
    router.push(`/course/${courseId}/test`);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-cyan-500 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome back, {user.name}!</h1>
            <p className="text-xl text-cyan-100 mb-8">Choose a course to start your micro-learning journey</p>
            
            {/* User Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-cyan-100">Courses Completed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-cyan-100">Lessons Mastered</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-cyan-100">Total Points</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Available Courses</h2>
          <p className="text-gray-400 text-lg">Select a course to begin your adaptive learning experience</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course.id)}
              className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 group"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${course.color} opacity-20`}></div>
                
                {/* Difficulty Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    course.difficulty === 'Beginner' ? 'bg-green-500 text-white' :
                    course.difficulty === 'Intermediate' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {course.difficulty}
                  </span>
                </div>

                {/* Subject Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-sm text-white">
                    {course.subject}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {course.description}
                </p>

                {/* Course Stats */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Duration:</span>
                    <span className="text-white font-medium">{course.duration}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Lessons:</span>
                    <span className="text-white font-medium">{course.totalLessons}</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Progress:</span>
                      <span className="text-white font-medium">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${course.color} h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Start Button */}
                <button className={`w-full mt-6 py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r ${course.color} hover:shadow-lg transform hover:scale-105 transition-all duration-200`}>
                  Start Learning
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-16 text-center">
          <div className="bg-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Quick Actions</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/dashboard')}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
              >
                View Dashboard
              </button>
              <button
                onClick={() => router.push('/leaderboard')}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
              >
                Leaderboard
              </button>
              <button
                onClick={handleLogout}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
