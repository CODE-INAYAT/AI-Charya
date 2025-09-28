import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

const stats = [
  { title: "Completed Topics", value: 24, color: "bg-green-500" },
  { title: "Learning Streak", value: "7 days", color: "bg-yellow-500" },
  { title: "Total Points", value: 3578, color: "bg-blue-500" },
  { title: "Global Rank", value: "#42", color: "bg-purple-500" },
];

const recentActivities = [
  {
    topic: "Neural Networks Introduction",
    date: "Today",
    score: 120,
    progress: 100,
  },
  {
    topic: "Machine Learning Basics",
    date: "Yesterday",
    score: 95,
    progress: 100,
  },
  { topic: "Data Preprocessing", date: "3 days ago", score: 85, progress: 70 },
  {
    topic: "Classification Algorithms",
    date: "5 days ago",
    score: 110,
    progress: 60,
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Your Learning Dashboard</h1>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col"
            >
              <div className={`${stat.color} w-12 h-1 rounded-full mb-4`}></div>
              <h2 className="text-gray-600 text-sm font-medium">
                {stat.title}
              </h2>
              <p className="text-3xl font-bold mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Recent Activity</h2>
            <Link href="/home">
              <div className="text-sm text-blue-600 hover:text-blue-800">
                View all
              </div>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b">
                  <th className="pb-3 font-medium">Topic</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Score</th>
                  <th className="pb-3 font-medium">Progress</th>
                </tr>
              </thead>
              <tbody>
                {recentActivities.map((activity, index) => (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-4 pr-4">{activity.topic}</td>
                    <td className="py-4 pr-4 text-gray-600">{activity.date}</td>
                    <td className="py-4 pr-4 font-medium">
                      {activity.score} pts
                    </td>
                    <td className="py-4 w-32">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${activity.progress}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/courses">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <h2 className="font-bold text-lg mb-2">Explore Courses</h2>
              <p className="text-gray-600">
                Discover new topics and expand your knowledge
              </p>
            </div>
          </Link>
          <Link href="/leaderboard">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <h2 className="font-bold text-lg mb-2">Leaderboard</h2>
              <p className="text-gray-600">
                See how you rank against other learners
              </p>
            </div>
          </Link>
          <Link href="/session">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <h2 className="font-bold text-lg mb-2">Start New Session</h2>
              <p className="text-gray-600">Continue your learning journey</p>
            </div>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
