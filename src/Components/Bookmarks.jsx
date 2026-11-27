import React, { useState, useEffect, useCallback, memo } from 'react';
import '../Styles/Bookmarks.css'; // Assuming you have a CSS file for styling the bookmarks
import { addBookmark, deleteBookmark, getAllBookmarks, updateBookmarkOnDB } from './IndexDB';
// BookmarkItem Component - Handles individual bookmark display and actions
// Wrapped with React.memo to prevent unnecessary re-renders
const BookmarkItem = memo(({ bookmark, onRemove, onUpdate, setParentConfirmation, setParentError }) => {
    // State to control the visibility of the three-dots menu
    const [showMenu, setShowMenu] = useState(false);
    // State to control if the bookmark is in editing mode
    const [isEditing, setIsEditing] = useState(false);
    // State for the edited bookmark name
    const [editedName, setEditedName] = useState(bookmark.name);
    // State for the edited bookmark URL
    const [editedUrl, setEditedUrl] = useState(bookmark.url);
    // State for error messages specific to editing
    const [editError, setEditError] = useState('');

    // Memoize handleUpdate to prevent re-creation on every BookmarkItem render
    const handleUpdate = useCallback(() => {
        setEditError(''); // Clear previous edit errors
        setParentConfirmation(''); // Clear parent confirmation
        setParentError(''); // Clear parent error

        // Validate inputs
        if (!editedName.trim() || !editedUrl.trim()) {
            setEditError('Name and URL cannot be empty.');
            return;
        }

        let validatedUrl = editedUrl.trim();
        // Prepend 'https://' if no protocol is specified for URL validation
        if (!validatedUrl.match(/^(https?|ftp):\/\//i)) {
            validatedUrl = 'https://' + validatedUrl;
        }

        try {
            new URL(validatedUrl); // Attempt to create a URL object to validate
        } catch (_) {
            setEditError('Please enter a valid URL (e.g., https://example.com or example.com).');
            return;
        }

        // Call the onUpdate prop to update the bookmark in the parent component's state
        onUpdate(bookmark.id, editedName.trim(), validatedUrl);
        setIsEditing(false); // Exit editing mode
        setShowMenu(false); // Hide the menu
        setParentConfirmation('Bookmark updated successfully!'); // Show confirmation in parent
    }, [bookmark.id, editedName, editedUrl, onUpdate, setParentConfirmation, setParentError]); // Dependencies for useCallback

    // Memoize handleCancelEdit
    const handleCancelEdit = useCallback(() => {
        setIsEditing(false); // Exit editing mode
        setEditedName(bookmark.name); // Reset edited name to original
        setEditedUrl(bookmark.url); // Reset edited URL to original
        setEditError(''); // Clear any edit errors
        setShowMenu(false); // Hide the menu
    }, [bookmark.name, bookmark.url]); // Dependencies for useCallback

    // Memoize handleRemove
    const handleRemove = useCallback(() => {
        onRemove(bookmark.id); // Call the onRemove prop to remove the bookmark
        setShowMenu(false); // Hide the menu
        setParentConfirmation('Bookmark removed successfully!'); // Show confirmation in parent
        setParentError(''); // Clear parent error
    }, [bookmark.id, onRemove, setParentConfirmation, setParentError]); // Dependencies for useCallback

    return (
        <li className="bookmark-li-items">
            {/* Bookmark Content (display or edit mode) */}
            {isEditing ? (
                <div>
                    {editError && <p>{editError}</p>} {/* Smaller error text */}
                    <input
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        placeholder="Name"
                        aria-label="Edit Bookmark Name"
                    />
                    <input
                        type="text"
                        value={editedUrl}
                        onChange={(e) => setEditedUrl(e.target.value)}
                        placeholder="URL"
                        aria-label="Edit Bookmark URL"
                    />
                    <div> {/* Smaller button spacing */}
                        <button className='theme-btns'
                            onClick={handleUpdate}
                        >
                            Save
                        </button>
                        <button className='theme-btns'
                            onClick={handleCancelEdit}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                // <a
                //     className="bookmark-link"
                //     href={bookmark.url}
                //     target="_blank"
                //     rel="noopener noreferrer"
                //     title={bookmark.url}
                // >
                <div className="bookmark-link" title={bookmark.url}>

                    <div className='bookmark-logo-container'>
                        {/* Favicon */}
                        <a className='bookmark-link-inner' href={bookmark.url}>
                            <img
                                src={bookmark.logo}
                                alt={`${bookmark.name} favicon`}
                                className="bookmark-logo-img" // Icon size remains 48x48
                                onError={(e) => {
                                    e.target.onerror = null; // Prevents looping on error
                                    e.target.src = 'https://placehold.co/48x48/cccccc/ffffff?text=🌐'; // Generic globe icon placeholder
                                }}
                            />
                        </a>

                        {/* Menu Button (three dots) */}
                        {!isEditing && (
                            <div className='menu-button-container'> {/* Adjusted top/right for smaller card */}
                                <button className="bookmark-menu-button"
                                    onClick={() => setShowMenu(!showMenu)}
                                    aria-label="Bookmark options"
                                >
                                    {/* Vertical ellipsis SVG icon - Adjusted path for full visibility */}
                                    <svg className="bookmark-menu-svg" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 4a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4z"></path>
                                    </svg>
                                </button>
                                {/* Dropdown Menu */}
                                {showMenu && (
                                    <div>
                                        <button
                                            onClick={() => { setIsEditing(true); setShowMenu(false); }}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={handleRemove}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    {/* Bookmark Name */}
                    <span className='bookmark-name'> {/* Smaller font, tighter padding */}
                        {bookmark.name}
                    </span>

                </div>

                // </a>
            )}
        </li>
    );
});

// BookmarkContainer Component - Contains all bookmark logic and UI
const Bookmarks = () => {
    // State to store the list of bookmarks
    const [bookmarks, setBookmarks] = useState([]);
    // State for the new bookmark's name input
    const [newBookmarkName, setNewBookmarkName] = useState('');
    // State for the new bookmark's URL input
    const [newBookmarkUrl, setNewBookmarkUrl] = useState('');
    // State for error messages
    const [errorMessage, setErrorMessage] = useState('');
    // State for confirmation message
    const [confirmationMessage, setConfirmationMessage] = useState('');
    // State to control visibility of the add bookmark form
    const [showAddForm, setShowAddForm] = useState(false);

    // Effect to load bookmarks from local storage on initial render
    useEffect(() => {
        const fetchBookmarks = async () => {
            try {
                const storedBookmarks = await getAllBookmarks(); // Await the promise
                if (storedBookmarks) {
                    setBookmarks(storedBookmarks); // Already a JS object
                }
            } catch (error) {
                console.error('Failed to load bookmarks from local storage:', error);
                setErrorMessage('Failed to load bookmarks. Please try again.');
            }
        };
        fetchBookmarks(); // Call the async function
    }, []);


    // Effect to save bookmarks to local storage whenever the bookmarks state changes
    // useEffect(() => {
    //     const saveBookmarks = async () => {
    //         try {
    //             await updateBookmark(bookmarks); // Await async save
    //         } catch (error) {
    //             console.error('Failed to save bookmarks to local storage:', error);
    //             setErrorMessage('Failed to save bookmarks. Please try again.');
    //         }
    //     };

    //     saveBookmarks();
    // }, [bookmarks]);

    // Function to add a new bookmark - Memoized with useCallback
    const addNewBookmark = useCallback(async (e) => {
        let domain = "";
        e.preventDefault(); // Prevent default form submission behavior

        // Clear previous messages
        setErrorMessage('');
        setConfirmationMessage('');

        // Basic validation
        if (!newBookmarkName.trim() || !newBookmarkUrl.trim()) {
            setErrorMessage('Please enter both a name and a URL for the bookmark.');
            return;
        }

        // Validate URL format
        let validatedUrl = newBookmarkUrl.trim();
        // Prepend 'https://' if no protocol is specified
        if (!validatedUrl.match(/^(https?|ftp):\/\//i)) {
            validatedUrl = 'https://' + validatedUrl;
        }

        try {
            const url = new URL(validatedUrl);      // Attempt to create a URL object to validate
            domain = url.hostname;
        } catch (_) {
            setErrorMessage('Please enter a valid URL (e.g., https://example.com or example.com).');
            return;
        }

        const logo = await fetchLogo(domain)
        const newBookmark = {
            id: Date.now(), // Unique ID for the bookmark
            name: newBookmarkName.trim(),
            url: validatedUrl, // Use the validated and potentially modified URL
            logo: logo
        };

        addBookmark(newBookmark) // Call the addBookmark function to save to IndexedDB
        setBookmarks((prevBookmarks) => [...prevBookmarks, newBookmark]); // Use functional update for state
        setNewBookmarkName(''); // Clear the name input
        setNewBookmarkUrl(''); // Clear the URL input
        setConfirmationMessage('');
        setShowAddForm(false); // Hide the form after adding a bookmark
    }, [newBookmarkName, newBookmarkUrl]); // Dependencies for useCallback

    // Function to remove a bookmark by its ID - Memoized with useCallback
    const removeBookmark = useCallback((id) => {
        deleteBookmark(id); // Call the deleteBookmark function to remove from IndexedDB
        setBookmarks((prevBookmarks) => prevBookmarks.filter((bookmark) => bookmark.id !== id)); // Use functional update
        // Confirmation message is now handled by BookmarkItem
    }, []); // No dependencies as it only uses the ID and functional update

    // Function to update an existing bookmark - Memoized with useCallback
    const updateBookmark = useCallback((id, newName, newUrl) => {
        setBookmarks((prevBookmarks) =>
            prevBookmarks.map((bookmark) =>
                bookmark.id === id ? { ...bookmark, name: newName, url: newUrl } : bookmark
            )
        );
        updateBookmarkOnDB(id, { name: newName, url: newUrl }); // Call the updateBookmark function to save changes
        // Confirmation message is now handled by BookmarkItem
    }, []); // No dependencies as it uses functional update

    function toAbsoluteUrl(url, domain) {
        if (!url) return null;
        if (url.startsWith("http")) return url;
        if (url.startsWith("//")) return "https:" + url;
        if (url.startsWith("/")) return `https://${domain}${url}`;
        return `https://${domain}/${url}`;
    }

    function fetchLogo(domain) {
        return new Promise((resolve, reject) => {
            chrome.runtime.sendMessage(
                { action: "fetchHTML", url: `https://${domain}` },
                (response) => {
                    if (chrome.runtime.lastError) {
                        reject(chrome.runtime.lastError);
                        return;
                    }
                    if (response?.html) {
                        const parser = new DOMParser();
                        const doc = parser.parseFromString(response.html, "text/html");
                        let logo =
                            doc.querySelector('link[rel="apple-touch-icon"]')?.getAttribute("href") ||
                            doc.querySelector('link[rel~="icon"]')?.getAttribute("href");
                        if (!logo) {
                            const firstImg = doc.querySelector("img");
                            logo = firstImg?.getAttribute("src");
                        }
                        if (!logo) {
                            logo = `https://${domain}/favicon.ico`;
                        }
                        logo = toAbsoluteUrl(logo, domain);
                        resolve(logo);
                    } else {
                        reject(response?.error || "No HTML returned");
                    }
                }
            );
        });
    }


    return (
        <div id='bookmarks-container'>

            {/* Error and Confirmation Messages */}
            {errorMessage && (
                <div>
                    {errorMessage}
                </div>
            )}
            {confirmationMessage && (
                <div>
                    {confirmationMessage}
                </div>
            )}

            {/* Add Bookmark Form - Conditionally rendered */}
            {showAddForm && (
                <form id='add-bookmark-form' onSubmit={addNewBookmark} >
                    <h2>Add New Bookmark</h2>
                    <div className='bookmark-entry-fields-container'>
                        <input
                            type="text"
                            className='bookmark-entry-fields'
                            value={newBookmarkName}
                            onChange={(e) => setNewBookmarkName(e.target.value)}
                            placeholder="e.g., Google Search"
                            aria-label="Bookmark Name"
                        />
                    </div>
                    <div className='bookmark-entry-fields-container'>
                        <input
                            type="text"
                            className='bookmark-entry-fields'
                            value={newBookmarkUrl}
                            onChange={(e) => setNewBookmarkUrl(e.target.value)}
                            placeholder="e.g., https://www.google.com or google.com"
                            aria-label="Bookmark URL"
                        />
                    </div>
                    <div>
                        <button className='theme-btns'
                            type="submit"
                        >
                            Add Bookmark
                        </button>
                        <button className='theme-btns'
                            type="button"
                            onClick={() => setShowAddForm(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Bookmarks List */}
            <h2>Take a Shortcut...</h2>
            {bookmarks.length === 0 ? (
                <ul className="bookmarks-list">
                    <li className="bookmark-li-items">
                        <div className='bookmark-link'>
                            <div className='bookmark-logo-container'>
                                {/* <div className='bookmark-logo-img'>
                                    +
                                </div> */}
                                <button className='bookmark-logo-img theme-btns'
                                    onClick={() => {
                                        setShowAddForm(!showAddForm);
                                        setErrorMessage(''); // Clear messages when toggling form
                                        setConfirmationMessage('');
                                    }}
                                >
                                    +
                                </button>
                            </div>
                            <span className='bookmark-name'>Add</span>
                        </div>
                    </li>
                </ul>

            ) : (
                <ul className="bookmarks-list">
                    {/* Map through bookmarks and render BookmarkItem for each */}
                    {bookmarks.map((bookmark) => (
                        <BookmarkItem
                            key={bookmark.id}
                            bookmark={bookmark}
                            onRemove={removeBookmark}
                            onUpdate={updateBookmark}
                            setParentConfirmation={setConfirmationMessage}
                            setParentError={setErrorMessage}
                        />
                    ))}
                    <li className="bookmark-li-items">
                        <div className='bookmark-link'>
                            <div className='bookmark-logo-container'>
                                {/* <div className='bookmark-logo-img'>
                                    +
                                </div> */}
                                <button className='bookmark-logo-img theme-btns'
                                    onClick={() => {
                                        setShowAddForm(!showAddForm);
                                        setErrorMessage(''); // Clear messages when toggling form
                                        setConfirmationMessage('');
                                    }}
                                >
                                    +
                                </button>
                            </div>
                            <span className='bookmark-name'>Add</span>
                        </div>
                    </li>
                </ul>
            )}
        </div>
    );
};

export default Bookmarks;