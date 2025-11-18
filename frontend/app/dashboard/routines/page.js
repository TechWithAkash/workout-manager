'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function RoutinesPage() {
    const [routines, setRoutines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingRoutine, setEditingRoutine] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '' });

    useEffect(() => {
        fetchRoutines();
    }, []);

    const fetchRoutines = async () => {
        try {
            setLoading(true);
            const data = await api.getRoutines();
            setRoutines(data);
            setError('');
        } catch (err) {
            setError('Failed to load routines');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingRoutine) {
                await api.updateRoutine(editingRoutine._id, formData);
            } else {
                await api.createRoutine(formData);
            }
            setShowModal(false);
            setFormData({ name: '', description: '' });
            setEditingRoutine(null);
            fetchRoutines();
        } catch (err) {
            setError(err.message || 'Failed to save routine');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this routine?')) return;

        try {
            await api.deleteRoutine(id);
            fetchRoutines();
        } catch (err) {
            setError('Failed to delete routine');
        }
    };

    const openEditModal = (routine) => {
        setEditingRoutine(routine);
        setFormData({ name: routine.name, description: routine.description || '' });
        setShowModal(true);
    };

    const openCreateModal = () => {
        setEditingRoutine(null);
        setFormData({ name: '', description: '' });
        setShowModal(true);
    };

    return (
        <div className="px-4 py-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Routines</h1>
                <button
                    onClick={openCreateModal}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                    + New Routine
                </button>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-center py-12">
                    <div className="text-xl text-gray-600">Loading routines...</div>
                </div>
            ) : routines.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <p className="text-gray-600 text-lg mb-4">No routines yet</p>
                    <button
                        onClick={openCreateModal}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Create Your First Routine
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {routines.map((routine) => (
                        <div key={routine._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{routine.name}</h3>
                            <p className="text-gray-600 mb-4">{routine.description || 'No description'}</p>
                            <div className="text-sm text-gray-500 mb-4">
                                {routine.workout_ids?.length || 0} workout(s) assigned
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => openEditModal(routine)}
                                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(routine._id)}
                                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            {editingRoutine ? 'Edit Routine' : 'New Routine'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Routine Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="e.g., Morning Workout, Full Body"
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    rows="3"
                                    placeholder="Describe the routine..."
                                />
                            </div>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditingRoutine(null);
                                        setFormData({ name: '', description: '' });
                                    }}
                                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
                                >
                                    {editingRoutine ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
