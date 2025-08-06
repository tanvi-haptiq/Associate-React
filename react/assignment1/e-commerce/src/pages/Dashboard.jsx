import React from 'react';
import { useSelector } from 'react-redux';

const Dashboard = () => {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <p className="text-center mt-10 text-xl">No user data available. Please log in.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Dashboard</h2>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={user.image}
          alt={`${user.firstName}'s avatar`}
          className="w-32 h-32 rounded-full border-2 border-gray-300"
        />
        <div className="flex-1">
          <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Birthdate:</strong> {user.birthDate}</p>
          <p><strong>Blood Group:</strong> {user.bloodGroup}</p>
          <p><strong>Company:</strong> {user.company?.name} ({user.company?.title})</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
