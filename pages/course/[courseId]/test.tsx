import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import MicroStepCard from "../../../components/MicroStepCard";
import { courseQuestions } from "../../../data/courseQuestions";
import { initState, updateState, decideNext } from "../../../lib/adaptive";
import type { Activity } from "../../../lib/types";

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

export default function CourseTestPage() {
  const router = useRouter();
  const { courseId } = router.query;
  const [user, setUser] = useState<any>(null);
  const [phase, setPhase] = useState<"pre" | "run" | "post" | "done">("pre");
  const [state, setState] = useState(() => initState());
  const [sessionLog, setSessionLog] = useState<any[]>([]);
  const [current, setCurrent] = useState<Activity | null>(null);
  const [stepCount, setStepCount] = useState(0);
  const [courseInfo, setCourseInfo] = useState<CourseInfo | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const MAX_STEPS = 8;

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(userData));

    // Get course info and questions
    if (courseId && typeof courseId === "string") {
      const course = courseData[courseId];
      if (course) {
        setCourseInfo(course);
        const questions = courseQuestions[courseId] || [];
        console.log("Loading questions for course:", courseId, questions);
        setActivities(questions);

        // If coming from learning page or another test with next=true parameter
        // Auto-start the test
        if (router.query.next) {
          setPhase("pre");
        }
      } else {
        router.push("/courses");
      }
    }
  }, [courseId, router]);

  function startSession() {
    console.log("Starting session with activities:", activities);
    setPhase("run");
    setState(initState());
    setSessionLog([]);
    setStepCount(0);
    // start with a simple activity (pretest item)
    const pre = activities.find((a) => a.difficulty === 1) || activities[0];
    console.log("Selected first activity:", pre);
    setCurrent(pre);
  }

  function pickByRule(rule: any, excludeIds: string[] = []) {
    if (!rule) return activities[(Math.random() * activities.length) | 0];
    const pick = activities.find(
      (a) =>
        (rule.type === "challenge" ? a.type === "mcq" : a.type === a.type) &&
        (!rule.difficulty || a.difficulty === rule.difficulty) &&
        !excludeIds.includes(a.id)
    );
    if (pick) return pick;
    // fallback by difficulty
    const fallback = activities.find(
      (a) =>
        a.difficulty === (rule.difficulty || 1) && !excludeIds.includes(a.id)
    );
    return fallback || activities[(Math.random() * activities.length) | 0];
  }

  const onComplete = (res: {
    correct: boolean;
    rtMs: number;
    hints: number;
    answerGiven?: string;
  }) => {
    const newState = updateState(state, res.correct, res.rtMs, res.hints);
    setState(newState);
    setSessionLog((s) => [
      ...s,
      { activity: current?.id, ...res, state: newState },
    ]);
    setStepCount((c) => c + 1);

    console.log("STATE_UPDATED", newState);

    if (stepCount + 1 >= MAX_STEPS) {
      setPhase("post");
      return;
    }

    const rule = decideNext(newState);
    // simple selection: find next activity by rule
    let next: Activity | undefined;
    if (rule.type === "break") {
      next = activities.find((a) => a.type === "break");
    } else if (rule.type === "example") {
      next = activities.find((a) => a.type === "example" && a.difficulty === 1);
    } else if (rule.type === "mcq") {
      next = activities.find(
        (a) => a.type === "mcq" && a.difficulty === rule.difficulty
      );
    } else {
      next = activities.find((a) => a.type === "mcq" && a.difficulty === 3);
    }
    if (!next) next = activities[(stepCount + 1) % activities.length];
    setCurrent(next);
  };

  const handleBackToCourses = () => {
    router.push("/courses");
  };

  if (!user || !courseInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {phase === "pre" && (
          <div className="bg-gray-800 rounded-2xl p-8 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-gray-400 mb-6">
                This adaptive micro-learning session will assess your current
                knowledge and adjust the difficulty based on your performance.
              </p>
              <div className="bg-gray-700 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
                <h3 className="font-semibold mb-2">What to expect:</h3>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• 8 micro-learning activities</li>
                  <li>• Adaptive difficulty adjustment</li>
                  <li>• Real-time feedback and hints</li>
                  <li>• Progress tracking</li>
                  <li>• Detailed performance report</li>
                </ul>
              </div>
            </div>
            <button
              onClick={startSession}
              disabled={activities.length === 0}
              className={`px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r ${
                courseInfo.color
              } hover:shadow-lg transform hover:scale-105 transition-all duration-200 ${
                activities.length === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {activities.length === 0
                ? "Loading Questions..."
                : "Start Learning Session"}
            </button>
          </div>
        )}

        {phase === "run" && current && (
          <div>
            {/* Progress Header */}
            <div className="bg-gray-800 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <div className="text-sm text-gray-400">
                  Step {stepCount + 1} of {MAX_STEPS}
                </div>
                <div className="text-sm text-gray-400">
                  Mastery: {(state.mastery * 100).toFixed(0)}%
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className={`bg-gradient-to-r ${courseInfo.color} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${((stepCount + 1) / MAX_STEPS) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Fatigue: {(state.fatigue * 100).toFixed(0)}%</span>
                <span>Streak: {state.streak}</span>
              </div>
            </div>

            {/* Activity Card */}
            <MicroStepCard activity={current} onComplete={onComplete} />
          </div>
        )}

        {phase === "run" && !current && (
          <div className="bg-gray-800 rounded-2xl p-8 text-center">
            <div className="text-red-400 mb-4">
              ⚠️ No questions available for this course
            </div>
            <p className="text-gray-400 mb-6">
              There seems to be an issue loading the questions. Please try
              again.
            </p>
            <button
              onClick={() => setPhase("pre")}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
            >
              Back to Start
            </button>
          </div>
        )}

        {phase === "post" && (
          <div className="bg-gray-800 rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-2 text-green-400">
                Session Complete!
              </h2>
              <p className="text-gray-400">
                Great job! You've completed your micro-learning session.
              </p>
            </div>

            {/* Performance Summary */}
            <div className="bg-gray-700 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Performance Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">25%</div>
                  <div className="text-sm text-gray-400">Starting Mastery</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">
                    {(state.mastery * 100).toFixed(0)}%
                  </div>
                  <div className="text-sm text-gray-400">Ending Mastery</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {sessionLog.filter((log) => log.correct).length}
                  </div>
                  <div className="text-sm text-gray-400">Correct Answers</div>
                </div>
              </div>

              {/* Detailed Log */}
              <div className="space-y-3">
                <h4 className="font-semibold">Activity Details:</h4>
                {sessionLog.map((log, i) => (
                  <div key={i} className="bg-gray-600 rounded p-3 text-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-medium">
                          Q{i + 1}: {log.activity}
                        </span>
                        <div className="text-gray-300 mt-1">
                          Answer:{" "}
                          <span
                            className={
                              log.correct ? "text-green-400" : "text-red-400"
                            }
                          >
                            {log.answerGiven}
                          </span>
                        </div>
                      </div>
                      <div className="text-right text-xs text-gray-400">
                        <div>{log.correct ? "✅" : "❌"}</div>
                        <div>Hints: {log.hints}</div>
                        <div>Time: {log.rtMs}ms</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  import("jspdf").then((jsPDF) => {
                    const doc = new jsPDF.jsPDF();
                    doc.text(`${courseInfo.title} - Session Report`, 10, 10);
                    doc.text(`Student: ${user.name}`, 10, 20);
                    doc.text(`Start Mastery: 25%`, 10, 30);
                    doc.text(
                      `End Mastery: ${(state.mastery * 100).toFixed(0)}%`,
                      10,
                      40
                    );
                    doc.text(
                      `Correct Answers: ${
                        sessionLog.filter((log) => log.correct).length
                      }/${sessionLog.length}`,
                      10,
                      50
                    );
                    sessionLog.forEach((log, i) => {
                      doc.text(
                        `Q${i + 1}: ${log.activity} | Ans: ${
                          log.answerGiven
                        } | ${log.correct ? "✅" : "❌"} | Hints: ${
                          log.hints
                        } | Time: ${log.rtMs}ms`,
                        10,
                        60 + i * 10
                      );
                    });
                    doc.save(
                      `${courseInfo.title
                        .toLowerCase()
                        .replace(/\s+/g, "-")}-session-report.pdf`
                    );
                  });
                }}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
              >
                Download Report
              </button>
              <button
                onClick={() => {
                  // Check if there are any wrong answers
                  const hasWrongAnswers = sessionLog.some(
                    (log) => !log.correct
                  );

                  // Store concepts that need review
                  if (hasWrongAnswers) {
                    // Extract wrong concepts (in a real app, these would be mapped from question IDs)
                    const wrongConcepts = sessionLog
                      .filter((log) => !log.correct)
                      .map((log) => {
                        // This is a simplified mapping - in a real app,
                        // you'd have a proper mapping from activity IDs to concepts
                        const conceptMap: Record<string, string> = {
                          q1: "Addition of Fractions",
                          q2: "Subtraction of Fractions",
                          q3: "Multiplication of Fractions",
                          q4: "Division of Fractions",
                          q5: "Equivalent Fractions",
                          q6: "Simplifying Fractions",
                          q7: "Mixed Numbers",
                          q8: "Decimals and Fractions",
                        };
                        return conceptMap[log.activity] || "Basic Concepts";
                      });

                    // Filter out duplicates without using Set
                    const uniqueWrongConcepts = wrongConcepts.filter(
                      (concept, index) =>
                        wrongConcepts.indexOf(concept) === index
                    );

                    // Store in session storage to be accessed in the learning page
                    sessionStorage.setItem(
                      "wrongConcepts",
                      JSON.stringify(uniqueWrongConcepts)
                    );

                    // Redirect to learning page
                    router.push(`/course/${courseId}/learning`);
                  } else {
                    // If no wrong answers, just move to the next test
                    router.push(`/course/${courseId}/test?next=true`);
                  }
                }}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors"
              >
                Continue Learning
              </button>
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className="bg-gray-800 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">What's Next?</h2>
            <p className="text-gray-400 mb-6">
              You've completed this session! Your progress has been saved and
              the system will adapt future content based on your performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/courses")}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
              >
                Back to Courses
              </button>
              <button
                onClick={() => {
                  // If we're coming from the learning page or another test
                  if (router.query.next) {
                    // Reset state for next test but keep context
                    setState(initState());
                    setSessionLog([]);
                    setStepCount(0);
                    setPhase("pre");
                  } else {
                    // Standard restart
                    setPhase("pre");
                    setState(initState());
                    setSessionLog([]);
                    setStepCount(0);
                  }
                }}
                className={`px-6 py-3 bg-gradient-to-r ${courseInfo.color} hover:shadow-lg rounded-lg font-medium transition-all`}
              >
                Take Another Session
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
