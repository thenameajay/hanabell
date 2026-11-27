import React, { useState } from 'react';

// NotesWidget component provides a simple text area for users to write notes.
const NotesWidget = () => {
    // State to store the content of the note.
    const [note, setNote] = useState('');

    // handleNoteChange updates the 'note' state as the user types.
    const handleNoteChange = (e) => {
        setNote(e.target.value);
        // In a full-fledged application, you would typically save this
        // note to persistent storage here (e.g., localStorage, a database).
    };

    return (
        <div>
            {/* Textarea element for inputting notes */}
            <textarea
                value={note} // Binds the textarea value to the 'note' state
                onChange={handleNoteChange} // Calls handleNoteChange on every input change
                placeholder="Write your notes here..." // Placeholder text
                rows="8" // Sets the initial visible number of lines
                style={{ width: '100%', resize: 'vertical' }} // Styles for width and vertical resizing
            ></textarea>
            {/* Informational paragraph about data persistence */}
            <p style={{ fontSize: '0.8em', color: '#aaa', marginTop: '5px' }}>
                Note: This is a simple note. It won't persist on refresh without further implementation (e.g., localStorage).
            </p>
        </div>
    );
};

export default NotesWidget;
