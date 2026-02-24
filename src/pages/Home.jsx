import { useState, useEffect } from "react";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(storedJobs);
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🔥 Hero Section */}
      <div className="bg-blue-600 text-white text-center py-16">
        <h1 className="text-4xl font-bold mb-4">
          Find Your Dream Job 🚀
        </h1>
        <p className="text-lg">
          Search and apply to thousands of jobs instantly
        </p>
      </div>

      <div className="max-w-5xl mx-auto p-6">

        {/* 🔎 Search Box */}
        <input
          type="text"
          placeholder="Search by title or company..."
          className="w-full p-3 rounded-lg border mb-6 shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* 📊 Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-center">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-2xl font-bold text-blue-600">{jobs.length}</h2>
            <p>Total Jobs</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-2xl font-bold text-green-600">120+</h2>
            <p>Companies</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-2xl font-bold text-purple-600">500+</h2>
            <p>Applicants</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-2xl font-bold text-red-600">24/7</h2>
            <p>Support</p>
          </div>
        </div>

        {/* 💼 Job Cards */}
        {filteredJobs.length === 0 ? (
          <p className="text-center text-gray-500">No jobs found</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredJobs.map((job, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition"
              >
                <h2 className="text-xl font-bold mb-2">
                  {job.title}
                </h2>
                <p className="text-gray-600 mb-1">{job.company}</p>
                <p className="text-gray-500 mb-3">{job.location}</p>

                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Home;