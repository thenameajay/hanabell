import { openDB } from 'idb';

const DB_NAME = 'BookmarkDB';
const STORE_NAME = 'bookmarks';

export const initDB = async () => {
    return await openDB(DB_NAME, 1, {
        upgrade(db) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id' }); // id comes from Date.now()
            }
        },
    });
};

// Add a new bookmark
export const addBookmark = async (bookmark) => {
    const db = await initDB();
    await db.put(STORE_NAME, bookmark); // put: add or update by id
};

// Get all bookmarks
export const getAllBookmarks = async () => {
    const db = await initDB();
    return await db.getAll(STORE_NAME);
};

// Update bookmark by id
export const updateBookmarkOnDB = async (id, updatedData) => {
    const db = await initDB();
    const existing = await db.get(STORE_NAME, id);
    if (!existing) throw new Error('Bookmark not found');
    const updated = { ...existing, ...updatedData };
    await db.put(STORE_NAME, updated);
};

// Delete bookmark by id
export const deleteBookmark = async (id) => {
    const db = await initDB();
    await db.delete(STORE_NAME, id);
};
