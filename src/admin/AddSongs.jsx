import React, { useState } from "react";
import Spinner from "../helpers/spinner";
import { __DB } from "../backend/FirebaseConfig";
import { doc, setDoc } from "firebase/firestore";

const AddSongs = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [songs, setSongs] = useState([
    {
      songName: "",
      songFile: null,
      songThumbnail: null,
      songSingers: "",
      songMood: "",
      songDirector: "",
    },
  ]);

  const addSong = () => {
    setSongs([
      ...songs,
      {
        songName: "",
        songFile: null,
        songThumbnail: null,
        songSingers: "",
        songMood: "",
        songDirector: "",
      },
    ]);
  };

  const removeSong = (index) => {
    setSongs(songs.filter((_, i) => i !== index));
  };

  const handleSongChange = (e, index) => {
    const { name, value } = e.target;
    setSongs((prevSongs) => {
      const updatedSongs = [...prevSongs];
      updatedSongs[index] = { ...updatedSongs[index], [name]: value };
      return updatedSongs;
    });
  };

  const handleSongFileChange = (e, index) => {
    const { name } = e.target;
    const file = e.target.files[0];
    setSongs((prevSongs) => {
      const updatedSongs = [...prevSongs];
      updatedSongs[index] = { ...updatedSongs[index], [name]: file };
      return updatedSongs;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const songData = await Promise.all(
        songs.map(async (song) => {
          const formDataThumbnail = new FormData();
          formDataThumbnail.append("file", song.songThumbnail);
          formDataThumbnail.append("upload_preset", "innovators hub music");

          const thumbnailResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dl2l0lcmy/image/upload",
            { method: "POST", body: formDataThumbnail }
          );
          const thumbnailResult = await thumbnailResponse.json();
          const songThumbnailURL = thumbnailResult.url;

          const formDataSong = new FormData();
          formDataSong.append("file", song.songFile);
          formDataSong.append("upload_preset", "innovators hub music");

          const songFileResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dl2l0lcmy/upload",
            { method: "POST", body: formDataSong }
          );
          const songFileResult = await songFileResponse.json();

          return {
            songId: songFileResult.asset_id,
            songName: song.songName,
            songURL: songFileResult.url,
            songThumbnailURL,
            songFormat: songFileResult.format,
            songBytes: songFileResult.bytes,
            songDuration: songFileResult.duration,
            songSingers: song.songSingers,
            songMood: song.songMood,
            songDirector: song.songDirector,
          };
        })
      );

      await Promise.all(
        songData.map(async (data) => {
          const songDocRef = doc(__DB, "song_collection", data.songId);
          await setDoc(songDocRef, data);
        })
      );

    
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex justify-center p-6">
      <form onSubmit={handleSubmit}>
        <h3 className="text-xl text-gray-400 font-serif mt-3">Song Details:</h3>
        <article className="mt-3 flex flex-col gap-4">
          {songs.map((song, index) => (
            <section className="bg-slate-700 rounded-lg p-4 w-[98%]" key={index}>
              <h4 className="text-center text-2xl font-[Courier]">
                Song {index + 1}
              </h4>
              <main className="flex flex-wrap gap-3">
                <div className="flex flex-col gap-2 w-[32%]">
                  <label className="text-indigo-400 font-serif text-lg">
                    Song Title:
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Song Name"
                    className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                    name="songName"
                    value={song.songName}
                    onChange={(e) => handleSongChange(e, index)}
                  />
                </div>
                <div className="flex flex-col gap-2 w-[32%]">
                  <label className="text-indigo-400 font-serif text-lg">
                    Song File:
                  </label>
                  <input
                    type="file"
                    name="songFile"
                    onChange={(e) => handleSongFileChange(e, index)}
                    className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:rounded-sm file:px-3 file:text-white"
                  />
                </div>
                <div className="flex flex-col gap-2 w-[32%]">
                  <label className="text-indigo-400 font-serif text-lg">
                    Song Thumbnail:
                  </label>
                  <input
                    type="file"
                    name="songThumbnail"
                    onChange={(e) => handleSongFileChange(e, index)}
                    className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:rounded-sm file:px-3 file:text-white"
                  />
                </div>
                <div className="flex flex-col gap-2 w-[32%]">
                  <label className="text-indigo-400 font-serif text-lg">
                    Singers:
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Singers Name"
                    name="songSingers"
                    value={song.songSingers}
                    onChange={(e) => handleSongChange(e, index)}
                    className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                  />
                </div>
                <div className="flex flex-col gap-2 w-[32%]">
                  <label className="text-indigo-400 font-serif text-lg">
                    Mood:
                  </label>
                  <input
                    type="text"
                    name="songMood"
                    value={song.songMood}
                    onChange={(e) => handleSongChange(e, index)}
                    placeholder="Enter Mood"
                    className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                  />
                </div>
                <div className="flex flex-col gap-2 w-[32%]">
                  <label className="text-indigo-400 font-serif text-lg">
                    Director:
                  </label>
                  <input
                    type="text"
                    name="songDirector"
                    value={song.songDirector}
                    onChange={(e) => handleSongChange(e, index)}
                    placeholder="Enter Director"
                    className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                  />
                </div>
                {/* <div className="flex justify-between w-[99%]">
                  {songs.length - 1 === index && (
                    <input
                      type="button"
                      value="Add Song"
                      className="py-2 px-4 bg-green-600 rounded-lg cursor-pointer"
                      onClick={addSong}
                    />
                  )}
                  {songs.length > 1 && (
                    <input
                      type="button"
                      value="Remove Song"
                      className="py-2 px-4 bg-red-600 rounded-lg cursor-pointer"
                      onClick={() => removeSong(index)}
                    />
                  )}
                </div> */}
              </main>
            </section>
          ))}
        </article>
        <button className="bg-blue-600 hover:bg-blue-800 w-[98%] mt-3 py-2 rounded-lg cursor-pointer">
          Upload Song
        </button>
      </form>
      {isLoading && <Spinner />}
    </section>
  );
};

export default AddSongs;
