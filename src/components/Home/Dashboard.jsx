import React, { useContext } from "react";
import { AlbumContextAPI } from "../../context/AlbumContext";
import Spinner from "../../helpers/spinner";
import { NavLink } from "react-router-dom";
import { SongsContextAPI } from "../../context/SongContext";
import { useRef } from "react";
import CustomAudioPlayer from "react-pro-audio-player";
import { ArtistContextAPI } from "../../context/ArtistContext";
import { TbMusicHeart } from "react-icons/tb";
import { IoMdAlbums } from "react-icons/io";
import { SiApplemusic } from "react-icons/si";

const Dashboard = () => {
  let { albums, isLoading } = useContext(AlbumContextAPI);
  const { artists } = useContext(ArtistContextAPI);
  const {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(SongsContextAPI);

  console.log(albums);
  console.log(songs);

  const handleClick = (index) => {
    setSongs(songs); // set playlist context
    setCurrentSongIndex(index); // which song
    setIsPlaying(true); // trigger play
  };

  return (
<div className="p-8 flex-grow transition-all duration-300">

        <div className="flex items-center gap-2 mb-4">
  <span className="text-3xl "><SiApplemusic /></span>
  <span className="text-2xl font-serif font-bold " id="popular albums">Popular Albums</span>
</div>
      <section className="mt-4 flex gap-8 overflow-x-auto scrollbar-hide">
        {albums.map((album) => {
          return (
            <NavLink
              to="/album-details"
              state={{ album }}
              key={album.albumId}
              className="p-4   bg-slate-700 rounded-lg hover:bg-black/70 cursor-pointer shrink-0"
            >
              <img
                src={album.albumPoster}
                alt=""
                className="w-[200px] h-[240px] rounded-lg"
              />
              <h3 className="mt-2 text-center text-xl font-semibold">
                {album.albumTitle}
              </h3>
            </NavLink>
          );
        })}
      </section>

      {/* <span><TbMusicHeart /></span><span className="text-3xl font-[serif] font-bold mt-3">Popular Songs</span> */}
      <div className="flex items-center gap-2 mb-4">
  <span className="text-3xl mt-10"><SiApplemusic /></span>
  <span className="text-2xl font-serif font-bold mt-10" id="only for you">Picked Only For You</span>
</div>

      <section className="mt-4 flex gap-8 overflow-x-auto scrollbar-hide ">
        {songs.map((song, index) => (
          <NavLink
            to="/song-details"
            state={{ song }}
            key={song.songId}
            onClick={() => handleClick(index)}
            className="p-4 bg-slate-700 rounded-lg hover:bg-black/70 cursor-pointer shrink-0"
          >
            <img
              src={song.songThumbnailURL}
              alt={song.songName}
              className="w-[200px] h-[240px] rounded-lg object-cover"
            />
            <h3 className="mt-2 text-center text-xl font-semibold">
              {song.songName}
            </h3>
          </NavLink>
        ))}
      </section>

      <div className="flex items-center gap-2 mb-4">
  <span className="text-3xl mt-10"><SiApplemusic /></span>
  <span className="text-2xl font-serif font-bold mt-10" id="popular artists">Popular Artists</span>
</div>
      <section className="mt-4 flex gap-8 overflow-x-auto scrollbar-hide ">
        {artists.map((artists, index) => (
          <NavLink
            to="/artist-details"
            state={{ artists }}
            key={artists.artistsId}
            onClick={() => handleClick(index)}
            className="p-4 hover:bg-slate-700 rounded-lg cursor-pointer shrink-0 "
          >
            <img
              src={artists.artistsPoster}
              
              className="w-[210px] h-[210px] rounded-full object-cover"
            />
            <h3 className="mt-2 text-center text-xl font-semibold">
              {artists.artistsTitle}
            </h3>
          </NavLink>
        ))}
      </section>
     

      <div className="flex items-center gap-2 mb-4">
  <span className="text-3xl mt-10"><SiApplemusic /></span>
  <span className="text-2xl font-serif font-bold mt-10" id="trending songs">Trending Songs</span>
</div>

      <section className="mt-4 flex gap-8 overflow-x-auto scrollbar-hide ">
        {songs.map((song, index) => (
          <NavLink
            to="/song-details"
            state={{ song }}
            key={song.songId}
            onClick={() => handleClick(index)}
            className="p-4 bg-slate-700 rounded-lg hover:bg-black/70 cursor-pointer shrink-0"
          >
            <img
              src={song.songThumbnailURL}
              alt={song.songName}
              className="w-[200px] h-[240px] rounded-lg object-cover"
            />
            <h3 className="mt-2 text-center text-xl font-semibold">
              {song.songName}
            </h3>
          </NavLink>
        ))}
      </section>



      {isLoading && <Spinner />}
    </div>
  );
};

export default Dashboard;



