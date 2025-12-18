import { useContext } from "react";
import BookmarkContext from "./BookmarkContext";

const useBookmarks = () => useContext(BookmarkContext);

export default useBookmarks;
