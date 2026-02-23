import { collection, getDocs } from "firebase/firestore";
import { createContext, useEffect, useState } from "react";
import { __DB } from "../backend/FirebaseConfig";

export const ArtistContextAPI = createContext();
let ArtistProvider = (props) => {
  let [artists, setArtists] = useState([]);
  let [isLoading,setIsLoading]=useState(false)  


  
    const [songs, setSongs] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentSongIndex, setCurrentSongIndex] = useState(null);

  useEffect(() => {
    let fetchArtists = async () => {
      try {
        setIsLoading(true)
        let artists_collection = collection(__DB, "artists_collection");
        let artistsSnapshot = await getDocs(artists_collection);
        let artistsList = artistsSnapshot.docs.map((doc) => doc.data());
        // console.log(albumList);
        setArtists(artistsList)
      } catch (error) {
        console.log(error);
      }
      finally{
        setIsLoading(false)
      }
    };
    fetchArtists();
  }, []);



  return (
    <ArtistContextAPI.Provider value={{ artists,isLoading,songs,setSongs,isPlaying,setIsPlaying,currentSongIndex,setCurrentSongIndex}}>
      {props.children}
    </ArtistContextAPI.Provider>
  );
};
export default ArtistProvider