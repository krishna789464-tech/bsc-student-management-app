export default function BSCStudentManagementApp() {
  const notices = [
    {
      title: 'Semester Exam Form Notice',
      date: '31 May 2026',
      desc: 'All B.Sc students must submit semester examination forms before 10 June 2026.',
    },
    {
      title: 'Google Classroom Integration Live',
      date: '28 May 2026',
      desc: 'Students can now access study materials directly from connected Google Classrooms.',
    },
  ];

  const registrationIssues = [
    'Low attendance issue',
    'Exam form submission pending',
    'Samarth portal login problem',
    'Fee payment verification pending',
  ];

  const studyMaterials = [
    {
      subject: 'Structural Geology',
      teacher: 'Dr. Sharma',
      classroom: 'Google Classroom Connected',
    },
    {
      subject: 'Mineralogy',
      teacher: 'Prof. Singh',
      classroom: 'Google Classroom Connected',
    },
    {
      subject: 'Engineering Mathematics',
      teacher: 'Dr. Verma',
      classroom: 'Google Classroom Connected',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">B.Sc Student Management Portal</h1>
              <p className="text-lg opacity-90">
                Smart academic platform for study materials, notices, classroom access, and student issue management.
              </p>
            </div>

            <button className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold shadow-md hover:scale-105 transition-transform">
              Login with Google
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Students</h2>
            <p className="text-4xl font-bold text-blue-600">1,250</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Courses</h2>
            <p className="text-4xl font-bold text-green-600">18</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Notices</h2>
            <p className="text-4xl font-bold text-orange-500">6</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Pending Issues</h2>
            <p className="text-4xl font-bold text-red-500">12</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Study Materials</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">
                  Sync Google Classroom
                </button>
              </div>

              <div className="space-y-4">
                {studyMaterials.map((item, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-2xl p-5 hover:shadow-md transition"
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">{item.subject}</h3>
                        <p className="text-gray-600">Teacher: {item.teacher}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                          {item.classroom}
                        </span>

                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
                          Open Classroom
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">News & Notices</h2>

              <div className="space-y-4">
                {notices.map((notice, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-blue-600 bg-gray-50 p-4 rounded-xl"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold">{notice.title}</h3>
                      <span className="text-sm text-gray-500">{notice.date}</span>
                    </div>

                    <p className="text-gray-700">{notice.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-5">Registration Issues</h2>

              <div className="space-y-3">
                {registrationIssues.map((issue, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-red-50 border border-red-100 p-4 rounded-2xl"
                  >
                    <p className="font-medium text-gray-700">{issue}</p>
                    <button className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition">
                      Resolve
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-5">Quick Access</h2>

              <div className="grid grid-cols-2 gap-4">
                <button className="bg-blue-100 text-blue-700 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform">
                  Attendance
                </button>

                <button className="bg-green-100 text-green-700 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform">
                  Assignments
                </button>

                <button className="bg-orange-100 text-orange-700 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform">
                  Timetable
                </button>

                <button className="bg-purple-100 text-purple-700 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform">
                  Results
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-3xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-3">Admin Panel</h2>
              <p className="mb-4 opacity-90">
                Manage student records, notices, classroom connections, and registration support requests.
              </p>

              <button className="bg-white text-indigo-700 px-5 py-3 rounded-2xl font-semibold hover:scale-105 transition-transform">
                Open Dashboard
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          Powered by Google Workspace • MicroHNM Technologies

/*
DEPLOYMENT GUIDE

1. Install Node.js
2. Create React App using Vite or Next.js
3. Copy this component into App.jsx
4. Run:
   npm install
   npm run dev

5. Publish on Vercel:
   - Upload project to GitHub
   - Go to vercel.com
   - Import GitHub repository
   - Click Deploy

6. Optional Backend Integration:
   - Firebase Authentication
   - Firestore Database
   - Google Classroom API
   - Google OAuth Login

7. Recommended Features:
   - Student Login System
   - Admin Dashboard
   - Attendance Tracking
   - Assignment Upload
   - PDF Study Material Viewer
   - Notice Push Notifications
*/
        </div>
      </div>
    </div>
  );
}
