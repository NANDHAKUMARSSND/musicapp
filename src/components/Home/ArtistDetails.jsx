import React, { useContext, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AlbumContextAPI } from "../../context/AlbumContext";
import { IoPlayCircle } from "react-icons/io5";
import toast from "react-hot-toast";
import { AuthContextAPI } from "../../context/AuthContext";
import { __AUTH } from "../../backend/FirebaseConfig";

import { ArtistContextAPI } from "../../context/ArtistContext";
import { BsFillPauseCircleFill } from "react-icons/bs";
import CustomAudioPlayer from "react-pro-audio-player";

const ArtistDetails = () => {
  let { authUser } = useContext(AuthContextAPI);
  let [togglePlay, setTogglePlay] = useState(true);
  let data = useLocation();
  let {
    state: { artists },
  } = data;
  // console.log(album);
  let {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(AlbumContextAPI);

  const handlePlay = () => {
    setSongs(artists.songs); 
    setCurrentSongIndex(0);
    setIsPlaying(true);
  };


  const handleStop = () => {
    
    setIsPlaying(false);
  };

  let handleClick = (index) => {
    setSongs(artists.songs);
    setCurrentSongIndex(index);
    if (currentSongIndex === index) {
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(true);
    }
  };

  const formatduration = (durationInSeconds) => {
    let minutes = Math.floor(durationInSeconds / 60);
    let seconds = Math.floor(durationInSeconds % 60);
    return ` ${minutes} : ${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <section className="p-6  w-[100%]">
      <article className="flex gap-8 bg-slate-900 hover:bg-slate-950 p-4 rounded-lg border-transparent border-1   hover:border-blue-500 pl-20 ml-35 h-[275px] pt-10 w-[75%]">
        <aside className="shrink-0">
          <img
            src={artists.artistsPoster}
            className="h-[200px] w-[200px] rounded-full"
          />
        </aside>
        <aside className="">
          <h2 className="text-7xl font-semibold font-serif">
            {artists.artistsTitle}
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-lg pl-4">
            <li className="flex ">
              <span className="w-[130px] font-serif font-bold ">
                No.of.Tracks
              </span>
              <span className="w-[20px] ">:</span>
              <span className="text-[20px] text-gray-500 font-semibold font-[Courier]">
                {artists.songs.length}
              </span>
            </li>

            <li className="flex">
              <span className="w-[130px] font-serif font-bold ">Languages</span>
              <span className="w-[20px] ">:</span>
              <span className="text-[20px] text-gray-500 font-semibold font-[Courier]">
                {artists.artistsLanguages}
              </span>
            </li>
           
          </ul>
        </aside>
      </article>

      {artists?.songs?.map((song, index) => (
        <div
          key={index}
          
          className="flex items-center justify-between bg-slate-900 hover:bg-slate-950 text-white p-4 rounded-md mb-4 cursor-pointer transition-all duration-300 mt-4"
        >
          <div className="flex items-center gap-4 ">
            <img
              src={song.songThumbnailURL}
              alt={song.songName}
              className="w-24 h-14 object-cover rounded-lg"
            />

            <div>
              <h2 className="text-xl font-bold">{song.songName}</h2>
             
              <p className="text-md text-gray-400 font-[mono]">
                Duration:{formatduration(song.songDuration)}
              </p>
            </div>
          </div>





<div>
      {isPlaying && currentSongIndex === index ? (
        <BsFillPauseCircleFill
          className="text-5xl cursor-pointer"
          onClick={() => {
            handleStop();
            toast.success("Song paused");
          }}
        />
      ) : (
        <IoPlayCircle
          className="text-5xl cursor-pointer"
          onClick={() => {
            if (authUser) {
              handleClick(index); 
              toast.success("Song is playing");
            } else {
              toast.error("Login to play this song");
            }
          }}
        />
      )}
    </div>
        </div>
      ))}
    

    </section>
  );
};

export default ArtistDetails;
