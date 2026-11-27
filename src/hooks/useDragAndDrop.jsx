import { useState, useRef } from 'react';

// useDragAndDrop is a custom React hook that provides drag-and-drop functionality
// for reordering items in a list.
const useDragAndDrop = (initialItems) => {
    // State to hold the current order of items
    const [items, setItems] = useState(initialItems);

    // useRef to store the index of the item being dragged
    const dragItem = useRef(null);
    // useRef to store the index of the item being dragged over
    const dragOverItem = useRef(null);

    // handleDragStart is called when a draggable item starts being dragged.
    // It records the index of the dragged item and sets the drag effect.
    const handleDragStart = (e, index) => {
        dragItem.current = index;
        // Set the allowed drag effect to 'move'
        e.dataTransfer.effectAllowed = 'move';
        // Add a 'dragging' class for visual feedback
        e.currentTarget.classList.add('dragging');
    };

    // handleDragEnter is called when a dragged item enters a droppable area.
    // It records the index of the item that is being dragged over.
    const handleDragEnter = (e, index) => {
        dragOverItem.current = index;
        // You could add visual feedback here, e.g., highlight the target area
    };

    // handleDragLeave is called when a dragged item leaves a droppable area.
    // This is a placeholder for removing visual feedback if it was added in handleDragEnter.
    const handleDragLeave = (e) => {
        // Remove visual indication if any
    };

    // handleDragEnd is called when the drag operation ends (e.g., mouse button released).
    // It reorders the items based on the drag and drop positions.
    const handleDragEnd = (e) => {
        // Remove the 'dragging' class
        e.currentTarget.classList.remove('dragging');

        // Create a mutable copy of the items array
        const newItems = [...items];
        // Remove the dragged item from its original position
        const draggedItemContent = newItems.splice(dragItem.current, 1)[0];
        // Insert the dragged item at the new position
        newItems.splice(dragOverItem.current, 0, draggedItemContent);

        // Update the state with the new order of items
        setItems(newItems);

        // Reset the ref values
        dragItem.current = null;
        dragOverItem.current = null;
    };

    // handleDragOver is called when a dragged item is dragged over a droppable area.
    // It's crucial to call e.preventDefault() to allow dropping.
    const handleDragOver = (e) => {
        e.preventDefault();
    };

    // Return the items and the handlers for drag-and-drop events
    return {
        items,
        setItems, // In case you need to update items from outside the hook
        handleDragStart,
        handleDragEnter,
        handleDragLeave,
        handleDragEnd,
        handleDragOver,
    };
};

export default useDragAndDrop;
