// BackgroundManager.jsx
import React, { useState } from 'react';
import { openDB } from 'idb';

const DB_NAME = 'backgroundDB';
const STORE_NAME = 'backgrounds';

const initDB = async () => {
    return openDB(DB_NAME, 1, {
        upgrade(db) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        },
    });
};

const BackgroundManager = ({ cancelButton }) => {
    const [imageUrl, setImageUrl] = useState("");
    const [file, setFile] = useState(null);

    // Load background
    const handleSubmit = async () => {
        const db = await initDB();

        try {
            let blob = null;

            const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB in bytes

            if (file && file.size > MAX_FILE_SIZE) {
                alert("File size exceeds 50MB limit.");
                return;
            }

            if (file) {
                blob = file;
            } else if (imageUrl.trim()) {
                const res = await fetch(imageUrl);
                blob = await res.blob();
            }

            if (blob) {
                await db.put(STORE_NAME, blob, 'background');
            }

            // Reset modal
            setImageUrl("");
            setFile(null);
            cancelButton(false); // Close the modal
        } catch (err) {
            alert("Failed to load image");
        }
    };

    return (
        <div>
            <div style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                zIndex: 1000
            }}>
                <div style={{
                    backgroundColor: '#fff',
                    padding: '20px',
                    borderRadius: '8px',
                    width: '90%',
                    maxWidth: '400px',
                    boxShadow: '0 0 10px rgba(0,0,0,0.3)',
                    background: 'rgb(0 0 0 / 59%)',
                }}>
                    <h3>Add Background Image</h3>

                    <div style={{ marginBottom: '10px' }}>
                        <label>Image URL:</label><br />
                        <input
                            type="text"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="https://example.com/image.jpg"
                            style={{
                                outline: 'none',
                                width: '80%',
                                backgroundColor: '#0000003d',
                                height: '20px',
                                color: 'white',
                                fontSize: '14px',
                                border: '1px solid white',
                                borderRadius: '10px',
                                padding: '1px 10px',
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '10px' }}>
                        <label>Or select a file:</label><br />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFile(e.target.files[0])}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <button onClick={handleSubmit}>Save</button>
                        <button onClick={() => cancelButton(false)}>Cancel</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default BackgroundManager;