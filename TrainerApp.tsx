import React, { useState } from 'react';

const TrainerApp = () => {
    const [workouts, setWorkouts] = useState([]);
    const [notes, setNotes] = useState('');
    const [error, setError] = useState('');
    const [inputValue, setInputValue] = useState('');

    const handleAddWorkout = () => {
        if (!inputValue) {
            setError('Workout cannot be empty!');
            return;
        }
        setWorkouts([...workouts, inputValue]);
        setInputValue('');
        setError('');
    };

    const handleClearWorkouts = () => {
        setWorkouts([]);
    };

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleNoteChange = (e) => {
        setNotes(e.target.value);
    };

    return (
        <div>
            <h1>Trainer Workout Management</h1>
            <input 
                type="text" 
                value={inputValue} 
                onChange={handleInputChange} 
                placeholder="Add a workout" 
            />
            <button onClick={handleAddWorkout}>Add Workout</button>
            <button onClick={handleClearWorkouts}>Clear Workouts</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <ul>
                {workouts.map((workout, index) => (
                    <li key={index}>{workout}</li>
                ))}
            </ul>
            <h2>Notes</h2>
            <textarea 
                value={notes} 
                onChange={handleNoteChange} 
                rows="4" 
                cols="50" 
                placeholder="Add your notes here"
            ></textarea>
        </div>
    );
};

export default TrainerApp;