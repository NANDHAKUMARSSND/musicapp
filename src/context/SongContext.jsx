




import React, { createContext, useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { __DB } from "../backend/FirebaseConfig";

// Create the context
export const SongsContextAPI = createContext();

const SongContext = (props) => {
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(null);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setIsLoading(true);
        const songsCollection = collection(__DB, "song_collection");
        const songsSnapshot = await getDocs(songsCollection);
        const songsList = songsSnapshot.docs.map((doc) => doc.data());
        setSongs(songsList);
      } catch (error) {
        console.error("Error fetching songs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSongs();
  }, []);

  return (
    <SongsContextAPI.Provider
      value={{
        songs,
        setSongs,
        isLoading,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,
      }}
    >
      {props.children}
    </SongsContextAPI.Provider>
  );
};

export default SongContext;



      