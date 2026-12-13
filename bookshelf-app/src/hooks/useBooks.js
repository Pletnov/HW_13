import { useContext } from "react";
import { BooksContext } from "../context/BooksContext";
export function useBooks() {
    const context = useContext(BooksContext);
    if(context === null) {
        throw new Error('useBooks() працює лише всередині <BooksProvider>');
    }
    return context;
}