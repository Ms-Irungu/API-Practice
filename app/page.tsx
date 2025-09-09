"use client"

import React, { useState, useEffect } from 'react';
import ActivityCard from '@/components/ActivityCard';

interface Activity {
  activity: string;
  availability: number;
  type: string;
  participants: number;
  price: number;
  accessibility: number;
  duration: number;
  kidFriendly: boolean;
  link: string;
  key: string;
}

const HomePage = () => {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const getBoredActivity = async () => {
    try {
      const response = await fetch("/api/bored");
      if (!response.ok) {
        throw new Error("Failed to fetch activity");
      }
      const data: Activity = await response.json();
      setActivity(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch when page loads
  useEffect(() => {
    getBoredActivity();
  }, []);


  return (
    <div className='min-h-screen'>
      <section className='py-10'>
        <div className="container mx-auto px:4 sm:px:6 lg:px-8">
          <h1 className=" text-center text-6xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
            Welcome to my newly created Next.js application
          </h1>
        </div>
      </section>
      <section className='py-14'>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className='text-center text-xl'>Loading...</p>
          ) : activity ? (
            <div className='bg-white/10 text-orange-700 shadow-md rounded-2xl p-6 w-full text-center'>
              <h2 className="text-xl font-bold mb-4">
                Random Activity
              </h2>
              <p className=" text-lg mb-2">{activity.activity}</p>
              <p className="text-sm ">
                Type: {activity.type} • Participants: {activity.participants}
              </p>
              <button
                onClick={getBoredActivity}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                New Activity
              </button>
            </div>
          ) : (
            <p className='text-center text-xl'>No activity found.</p>
          )}
        </div>
      </section>
      <section className='py-14'>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ActivityCard />
        </div>
      </section>
    </div>

  )
}

export default HomePage;