import React, { useContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { IoPlayCircle } from "react-icons/io5";
import { AlbumContextAPI } from "../../context/AlbumContext";
import { AuthContextAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";

import { BsFillPauseCircleFill} from "react-icons/bs";


const SongDetails = () => {
  const { state } = useLocation();
  const { song } = state;
let [togglePlay, setTogglePlay] = useState(true);
  const {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(AlbumContextAPI);

  const { authUser } = useContext(AuthContextAPI);

  const handlePlay = () => {
    setSongs([song]); // single song in list
    setCurrentSongIndex(0);
    setIsPlaying(true);
  };


  const handleStop = () => {
    
    setIsPlaying(false);
  };

  const formatduration = (durationInSeconds) => {
    let minutes = Math.floor(durationInSeconds / 60);
    let seconds = Math.floor(durationInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <section className="p-6 ">
        <article className="flex  gap-8 bg-slate-900 hover:bg-slate-950 p-4 rounded-lg border-transparent border-1 hover:border-blue-500 w-[800px]">
          <aside className="shrink-0 relative">
            <img
              src={song.songThumbnailURL}
              alt="Song Thumbnail"
              className="h-[200px] w-[200px] rounded-md  "
              
             
            />
              {togglePlay ? (
                           <IoPlayCircle className="text-5xl absolute top-19 left-18 cursor-pointer"
                            // onClick={() => setTogglePlay(!togglePlay)}
                            onClick={() => {
                              if (authUser) {
                                setTogglePlay(!togglePlay);
                                handlePlay();
                              } else {
                                toast.error("Login to play this song");
                              }
                            }}
                          />
                        ) : (
                          <BsFillPauseCircleFill
                            className="text-5xl absolute top-19 left-18 cursor-pointer"
                            onClick={() =>{ setTogglePlay(!togglePlay),handleStop();}}
                          />
                        )}
            
          </aside>
          <aside>
            <h2 className="text-3xl font-semibold font-serif">
              {song.songName}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-lg">
              <li className="flex">
                <span className="w-[140px] font-bold">Singers</span>
                <span className="w-[20px]">:</span>
                <span className="text-gray-400 font-[Courier]">
                  {song.songSingers}
                </span>
              </li>
              <li className="flex">
                <span className="w-[140px] font-bold">Director</span>
                <span className="w-[20px]">:</span>
                <span className="text-gray-400 font-[Courier]">
                  {song.songDirector}
                </span>
              </li>
              <li className="flex">
                <span className="w-[140px] font-bold">Mood</span>
                <span className="w-[20px]">:</span>
                <span className="text-gray-400 font-[Courier]">
                  {song.songMood}
                </span>
              </li>
              <li className="flex">
                <span className="w-[140px] font-bold">Duration</span>
                <span className="w-[20px]">:</span>
                <span className="text-gray-400 font-[Courier]">
                  {formatduration(song.songDuration)}
                </span>
              </li>
            </ul>
          </aside>
        </article>
      </section>
    </>
  );
};

export default SongDetails;
