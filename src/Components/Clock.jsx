import React, { useState, useEffect } from 'react';
import '../Styles/Clock.css'; // Assuming you have a CSS file for styling the clock

function Clock() {
    // State to hold the current time
    const [time, setTime] = useState(new Date());

    // useEffect hook to update the time efficiently
    useEffect(() => {
        let timerId;

        // Function to calculate time until the next minute starts
        const calculateTimeToNextMinute = () => {
            const now = new Date();
            const seconds = now.getSeconds();
            const milliseconds = now.getMilliseconds();
            // Calculate milliseconds remaining until the start of the next minute
            // If it's exactly 0 seconds and 0 milliseconds, it means the minute just started, so wait 60 seconds.
            const delay = (60 - seconds) * 1000 - milliseconds;
            return delay > 0 ? delay : 60 * 1000; // Ensure delay is positive, if not, wait a full minute
        };

        // Function to set up the timer
        const setupTimer = () => {
            clearTimeout(timerId); // Clear any existing timeout/interval
            const delay = calculateTimeToNextMinute();

            // Set a timeout for the first update at the start of the next minute
            timerId = setTimeout(() => {
                setTime(new Date()); // Update the time immediately
                // After the first update, set an interval to update every 60 seconds
                timerId = setInterval(() => {
                    setTime(new Date());
                }, 60 * 1000); // Update every minute
            }, delay);
        };

        setupTimer(); // Initial setup

        // Clean up the interval/timeout when the component unmounts
        return () => {
            clearTimeout(timerId); // Clear both setTimeout and setInterval
            if (timerId) { // Ensure timerId is not null/undefined before clearing interval
                clearInterval(timerId);
            }
        };
    }, []); // Empty dependency array means this effect runs once on mount and cleans up on unmount

    // Function to format the time for display (HH:MM)
    const formatTime = (date) => {
        const hours = date.getHours();
        const minutes = date.getMinutes();

        // Pad hours and minutes with leading zeros if they are less than 10
        const formattedHours = hours < 10 ? '0' + hours : hours;
        const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

        return `${formattedHours}:${formattedMinutes}`;
    };

    // Function to format the date for display (Day, Month Date)
    const formatDate = (date) => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        const dayOfWeek = days[date.getDay()];
        const month = months[date.getMonth()];
        const dayOfMonth = date.getDate();

        return `${dayOfWeek}, ${month} ${dayOfMonth}`;
    };

    // Render the clock UI
    return (
        <div id='clock-container'>
            <div id='clock-content-div'>
                <div id='clock-time-div'>
                    {formatTime(time)}
                </div>
                <div id='clock-date-div'>
                    {formatDate(time)}
                </div>
            </div>
        </div>
    );
}

export default Clock;