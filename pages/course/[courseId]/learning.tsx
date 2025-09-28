import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

interface TabProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const Tab: React.FC<TabProps> = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-t-lg ${
        active
          ? "bg-gray-700 text-white"
          : "bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700"
      }`}
    >
      {label}
    </button>
  );
};

interface CourseInfo {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: string;
  color: string;
}

const courseData: Record<string, CourseInfo> = {
  fractions: {
    id: "fractions",
    title: "Fractions Mastery",
    description:
      "Learn to add, subtract, multiply, and divide fractions with confidence",
    subject: "Mathematics",
    difficulty: "Beginner",
    color: "from-blue-500 to-purple-600",
  },
  "algebra-basics": {
    id: "algebra-basics",
    title: "Algebra Fundamentals",
    description: "Master the basics of algebraic expressions and equations",
    subject: "Mathematics",
    difficulty: "Intermediate",
    color: "from-green-500 to-teal-600",
  },
  "geometry-shapes": {
    id: "geometry-shapes",
    title: "Geometric Shapes & Properties",
    description:
      "Explore the world of shapes, angles, and spatial relationships",
    subject: "Mathematics",
    difficulty: "Beginner",
    color: "from-orange-500 to-red-600",
  },
  "physics-motion": {
    id: "physics-motion",
    title: "Physics: Motion & Forces",
    description: "Understand the fundamental concepts of motion and forces",
    subject: "Physics",
    difficulty: "Intermediate",
    color: "from-indigo-500 to-blue-600",
  },
  "chemistry-basics": {
    id: "chemistry-basics",
    title: "Chemistry Basics",
    description: "Discover atoms, molecules, and chemical reactions",
    subject: "Chemistry",
    difficulty: "Beginner",
    color: "from-pink-500 to-purple-600",
  },
  "biology-cells": {
    id: "biology-cells",
    title: "Biology: Cell Structure",
    description:
      "Learn about the building blocks of life - cells and their functions",
    subject: "Biology",
    difficulty: "Beginner",
    color: "from-emerald-500 to-green-600",
  },
};

export default function CourseLearningPage() {
  const router = useRouter();
  const { courseId } = router.query;
  const [user, setUser] = useState<any>(null);
  const [courseInfo, setCourseInfo] = useState<CourseInfo | null>(null);
  const [activeTab, setActiveTab] = useState("video");
  const [wrongConcepts, setWrongConcepts] = useState<string[]>([]);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(userData));

    // Get course info
    if (courseId && typeof courseId === "string") {
      const course = courseData[courseId];
      if (course) {
        setCourseInfo(course);
      } else {
        router.push("/courses");
      }
    }

    // Get wrong concepts from session storage
    const conceptsData = sessionStorage.getItem("wrongConcepts");
    if (conceptsData) {
      setWrongConcepts(JSON.parse(conceptsData));
    }
  }, [courseId, router]);

  const handleBackToCourses = () => {
    router.push("/courses");
  };

  const handleFinished = () => {
    if (courseId) {
      router.push(`/course/${courseId}/test?next=true`);
    }
  };

  if (!user || !courseInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Header />

      {/* Course Header */}
      <div className={`bg-gradient-to-r ${courseInfo.color} py-6`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={handleBackToCourses}
                className="flex items-center text-white/80 hover:text-white transition-colors mb-2"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Courses
              </button>
              <h1 className="text-3xl font-bold">{courseInfo.title}</h1>
              <p className="text-white/80 mt-1">{courseInfo.description}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-white/80">Welcome, {user.name}</div>
              <div className="text-sm text-white/60">
                {courseInfo.subject} • {courseInfo.difficulty}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-gray-800 rounded-2xl p-6">
            {/* Topics to Review */}
            <div className="mb-6 bg-gray-700/50 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">Topics to Review:</h3>
              <div className="flex flex-wrap gap-2">
                {wrongConcepts.length > 0 ? (
                  wrongConcepts.map((concept, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 text-sm rounded-full bg-gradient-to-r ${courseInfo.color} bg-opacity-20`}
                    >
                      {concept}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400">
                    No specific topics to review
                  </span>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-700 mb-6">
              <div className="flex space-x-2">
                <Tab
                  label="Video"
                  active={activeTab === "video"}
                  onClick={() => setActiveTab("video")}
                />
                <Tab
                  label="Flash Cards"
                  active={activeTab === "flashcards"}
                  onClick={() => setActiveTab("flashcards")}
                />
                <Tab
                  label="Chatbot"
                  active={activeTab === "chatbot"}
                  onClick={() => setActiveTab("chatbot")}
                />
                <Tab
                  label="Documents"
                  active={activeTab === "documents"}
                  onClick={() => setActiveTab("documents")}
                />
              </div>
            </div>

            {/* Tab Content */}
            <div className="mb-8">
              {activeTab === "video" && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Video Tutorials</h2>
                  <div className="aspect-w-16 aspect-h-9 bg-gray-900 rounded-lg mb-4">
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <svg
                          className="mx-auto h-12 w-12 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <p className="mt-2 text-sm text-gray-400">
                          Video tutorial will be available here
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <h3 className="font-semibold mb-2">
                        Introduction to {courseInfo.title}
                      </h3>
                      <p className="text-sm text-gray-300">
                        Duration: 12:34 • Instructor: Dr. Smith
                      </p>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <h3 className="font-semibold mb-2">
                        Understanding {wrongConcepts[0] || "Core Concepts"}
                      </h3>
                      <p className="text-sm text-gray-300">
                        Duration: 8:15 • Instructor: Prof. Johnson
                      </p>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <h3 className="font-semibold mb-2">
                        Advanced {courseInfo.subject} Techniques
                      </h3>
                      <p className="text-sm text-gray-300">
                        Duration: 15:47 • Instructor: Dr. Garcia
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "flashcards" && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Flash Cards</h2>
                  <div className="space-y-6">
                    <div className="bg-gray-700 rounded-lg h-48 flex items-center justify-center p-6 text-center cursor-pointer hover:bg-gray-600 transition-colors">
                      <div>
                        <h3 className="font-bold mb-2">
                          What is {wrongConcepts[0] || courseInfo.title}?
                        </h3>
                        <p className="text-sm text-gray-300">
                          (Click to flip card)
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-700 rounded-lg h-32 flex items-center justify-center p-4 text-center cursor-pointer hover:bg-gray-600 transition-colors">
                        <div>
                          <h3 className="font-bold">Key Properties</h3>
                          <p className="text-sm text-gray-300">
                            (Click to flip)
                          </p>
                        </div>
                      </div>
                      <div className="bg-gray-700 rounded-lg h-32 flex items-center justify-center p-4 text-center cursor-pointer hover:bg-gray-600 transition-colors">
                        <div>
                          <h3 className="font-bold">Common Formulas</h3>
                          <p className="text-sm text-gray-300">
                            (Click to flip)
                          </p>
                        </div>
                      </div>
                      <div className="bg-gray-700 rounded-lg h-32 flex items-center justify-center p-4 text-center cursor-pointer hover:bg-gray-600 transition-colors">
                        <div>
                          <h3 className="font-bold">Important Examples</h3>
                          <p className="text-sm text-gray-300">
                            (Click to flip)
                          </p>
                        </div>
                      </div>
                      <div className="bg-gray-700 rounded-lg h-32 flex items-center justify-center p-4 text-center cursor-pointer hover:bg-gray-600 transition-colors">
                        <div>
                          <h3 className="font-bold">Practice Problems</h3>
                          <p className="text-sm text-gray-300">
                            (Click to flip)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "chatbot" && (
                <div>
                  <h2 className="text-xl font-bold mb-4">
                    AI Learning Assistant
                  </h2>
                  <div className="bg-gray-700 rounded-lg p-4 h-96 flex flex-col">
                    <div className="flex-grow overflow-y-auto mb-4 space-y-3 p-2">
                      <div className="bg-gray-800 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">
                          Hello! I'm your AI learning assistant. How can I help
                          you understand {courseInfo.title} today?
                        </p>
                      </div>
                      <div className="bg-gray-600 rounded-lg p-3 max-w-xs ml-auto">
                        <p className="text-sm">
                          Can you explain{" "}
                          {wrongConcepts[0] || "the main concepts"} in simple
                          terms?
                        </p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-3 max-w-md">
                        <p className="text-sm">
                          Of course! {wrongConcepts[0] || courseInfo.title} is
                          about understanding how elements interact in the
                          subject of {courseInfo.subject}. The key principle is
                          that...
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ask something about this topic..."
                        className="flex-grow bg-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <button
                        className={`px-4 py-2 bg-gradient-to-r ${courseInfo.color} rounded-lg`}
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "documents" && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Learning Documents</h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-700 rounded-lg flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">
                          {courseInfo.title} - Comprehensive Guide
                        </h3>
                        <p className="text-sm text-gray-300">
                          PDF • 24 pages • Updated 2 months ago
                        </p>
                      </div>
                      <button className="p-2 bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">
                          Practice Workbook: {courseInfo.subject} Examples
                        </h3>
                        <p className="text-sm text-gray-300">
                          PDF • 18 pages • Updated 1 month ago
                        </p>
                      </div>
                      <button className="p-2 bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">
                          Quick Reference: {wrongConcepts[0] || "Key Concepts"}
                        </h3>
                        <p className="text-sm text-gray-300">
                          PDF • 5 pages • Updated 2 weeks ago
                        </p>
                      </div>
                      <button className="p-2 bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">
                          Advanced {courseInfo.subject} Topics
                        </h3>
                        <p className="text-sm text-gray-300">
                          PDF • 32 pages • Updated 3 months ago
                        </p>
                      </div>
                      <button className="p-2 bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Finished Button */}
            <div className="flex justify-center">
              <button
                onClick={handleFinished}
                className={`px-8 py-3 bg-gradient-to-r ${courseInfo.color} hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold rounded-lg`}
              >
                I'm Finished - Take the Test
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
