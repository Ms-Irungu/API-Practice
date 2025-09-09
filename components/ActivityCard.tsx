"use client";
import React, { useState, useEffect } from "react";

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

const ActivityCard: React.FC = () => {
    const [activity, setActivity] = useState<Activity | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const getBoredActivity = () => {
        setLoading(true);
        fetch("/api/bored")
            .then((response) => {
                if (!response.ok) throw new Error("Failed to fetch activity");
                return response.json();
            })
            .then((data: Activity) => {
                setActivity(data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        getBoredActivity();
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!activity) {
        return <p>No activity found.</p>;
    }

    return (
        <div className="bg-white/10 text-orange-700 shadow-md rounded-2xl p-6 w-full text-center">
            <h2>{activity.activity}</h2>
            <p>Type: {activity.type}</p>
            <p>Participants: {activity.participants}</p>
            <button
                onClick={getBoredActivity}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
                New Activity
            </button>
        </div>
    );
};

export default ActivityCard;