'use client';

import Link from 'next/link';

export default function DashboardPage() {
    return (
        <div className="px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Workouts Card */}
                <Link href="/dashboard/workouts">
                    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-blue-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">Workouts</h2>
                                <p className="text-gray-600">Manage your workout exercises</p>
                            </div>
                            <div className="text-blue-600">
                                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Routines Card */}
                <Link href="/dashboard/routines">
                    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-purple-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">Routines</h2>
                                <p className="text-gray-600">Organize workout routines</p>
                            </div>
                            <div className="text-purple-600">
                                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Quick Stats */}
            <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Welcome to Workout Manager!</h2>
                <p className="text-gray-600 mb-4">
                    Start managing your fitness journey by creating workouts and organizing them into routines.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        href="/dashboard/workouts"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
                    >
                        Create Workout
                    </Link>
                    <Link
                        href="/dashboard/routines"
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
                    >
                        Create Routine
                    </Link>
                </div>
            </div>
        </div>
    );
}
