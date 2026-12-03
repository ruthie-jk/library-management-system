
import { createContext, useContext, useEffect, useReducer } from "react";

const ReadingListContext = createContext(null);

const STORAGE_KEY = "readingList";

// Reducer handles all reading list actions
function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const bookExists = state.some(
        (book) => book.id === action.payload.id
      );

      if (bookExists) return state;

      return [...state, action.payload];
    }

    case "REMOVE_BOOK":
      return state.filter(
        (book) => book.id !== action.payload
      );

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
}

// Restore saved reading list from localStorage
function getInitialReadingList() {
  try {
    const savedList = localStorage.getItem(STORAGE_KEY);
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error("Could not restore reading list:", error);
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialReadingList
  );

  // Persist reading list whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(readingList)
      );
    } catch (error) {
      console.error("Could not save reading list:", error);
    }
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

// Custom hook for accessing reading list context
export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      "useReadingList must be used within a ReadingListProvider"
    );
  }

  return context;
}
