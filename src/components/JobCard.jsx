function JobCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold">Frontend Developer</h3>
      <p className="text-gray-600">Company: Google</p>
      <p className="text-gray-600">Location: Remote</p>

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;