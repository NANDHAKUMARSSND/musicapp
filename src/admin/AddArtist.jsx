import React, { useState } from "react";
import Spinner from "../helpers/spinner";
import { __DB } from "../backend/FirebaseConfig";
import { doc, setDoc } from "firebase/firestore";

const AddArtist = () => {
  let [isLoading, setIsLoading] = useState(false);
  let [artists, setArtists] = useState({
    artistsTitle: "",
    artistsPoster: null,
    artistsDuration:"",
    artistsLanguages: "",
    
  });
  let {
    artistsTitle,
    artistsPoster,
    artistsDuration,
    artistsLanguages,
   
  } = artists;
  let handleArtistsChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setArtists({ ...artists, [key]: value });
  };
  let handleArtistsPosterChange = (e) => {
    let file = e.target.files[0];
    setArtists({ ...artists, artistsPoster: file });
  };

  let initialSongData = {
    songName: "",
    songFile: null,
    songThumbnail: null,
    songSingerName:""
  };

  let [songs, setSongs] = useState([initialSongData]);

  let addSongs = () => {
    setSongs([...songs, { ...initialSongData }]);
  };

  let removeSong = (ind) => {
    let newSongs = songs.filter((value, index) => index !== ind);
    setSongs(newSongs);
  };

  let handleSongChange = (e, index) => {
    let value = e.target.value;
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = value;
    setSongs(copy);
  };

  let handleSongFileChange = (e, index) => {
    let file = e.target.files[0];
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = file;
    setSongs(copy);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setIsLoading(true)
      let artistsPosterData=new FormData()
      artistsPosterData.append("file",artistsPoster)
      artistsPosterData.append("upload_preset","innovators hub music")
      let response=await   fetch("https://api.cloudinary.com/v1_1/dl2l0lcmy/image/upload",{method:"POST",body:artistsPosterData})
      let posterResult=await response.json()
      // console.log(posterResult);
      let artistsId=posterResult.asset_id;
      let artistsPosterURL=posterResult.url
      let artistsData={
        artistsId:artistsId,
        artistsTitle:artistsTitle,
        artistsPoster:artistsPosterURL,
        artistsDuration:artistsDuration,
        artistsLanguages:artistsLanguages,
       
      }
      // console.log(albumData);
let songData=[]
      await Promise.all(songs.map(async (value, index) => {
        // console.log(value);
        
        let songThumbnailData = new FormData();
        songThumbnailData.append("file", value.songThumbnail);
        songThumbnailData.append("upload_preset", "innovators hub music");
        let songThumbnailResponse = await fetch(
          "https://api.cloudinary.com/v1_1/dl2l0lcmy/image/upload",
          { method: "POST", body: songThumbnailData }
        );
        let songThumbnailResult = await songThumbnailResponse.json();
        let songThumbnailURL = songThumbnailResult.url;


        let songFileData = new FormData();
        songFileData.append("file", value.songFile);
        songFileData.append("upload_preset", "innovators hub music");
        let songFileResponse = await fetch(
          "https://api.cloudinary.com/v1_1/dl2l0lcmy/upload",
          { method: "POST", body: songFileData }
        );
        let songFileResult = await songFileResponse.json();

        console.log(songFileResult);

        let songFileURL = songFileResult.url;
        let songFileFormat = songFileResult.format;
        let songFileBytes = songFileResult.bytes;
        let songFileId=songFileResult.asset_id;
        let songFileDuration=songFileResult.duration

let songPayload={
  songId:songFileId,
  songName:value.songName,
  songURL:songFileURL,
  songThumbnailURL:songThumbnailURL,
  songFormat:songFileFormat,
  songBytes:songFileBytes,
  songDuration:songFileDuration,
  songSingerName:value.songSingerName
 
}
songData.push(songPayload)
console.log(songPayload);



        // console.log(songThumbnailURL);
        // console.log(songFileURL);
        // console.log(songFileFormat);
        // console.log(songFileBytes);
        // console.log(songFileId);
        // console.log(songFileDuration);
      
        
        
      }))
      let payload={...artistsData,songs:songData}
      console.log(payload);
      console.log("Final payload being saved to Firestore:", payload);

let artists_collection=doc(__DB,"artists_collection",artistsData.artistsId)
await setDoc(artists_collection,payload)

    } catch (error) {
      console.log(error);
      // toast.error(error)
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="h-[100%] w-[100%] flex justify-center p-6 ">
      <article className="min-h-[800px] w-[75%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl font-[Courier]">Add Artist</h2>
        <form className="mt-3" onSubmit={handleSubmit}>
          <h3 className="text-xl text-gray-400 font-serif ">Artist Details:</h3>
          <article className="mt-3 flex flex-wrap gap-3">
            <div className="flex flex-col gap-2 w-[48%]">
              <label
                htmlFor="albumTitle"
                className="text-indigo-400 font-serif text-lg"
              >
                Artist Name:
              </label>
              <input
                type="text"
                id="albumTitle"
                placeholder="Enter Artist Name"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                name="artistsTitle"
                value={artistsTitle}
                onChange={handleArtistsChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]">
              <label
                htmlFor="albumPoster"
                className="text-indigo-400 font-serif text-lg"
              >
                Artist Poster:
              </label>
              <input
                type="file"
                id="albumPoster"
                name="albumPoster"
                onChange={handleArtistsPosterChange}
                className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:rounded-sm file:px-3 file:text-white"
              />
            </div>
            
            <div className="flex flex-col gap-2 w-[48%]">
              <label
                htmlFor="languages"
                className="text-indigo-400 font-serif text-lg"
              >
                Languages:
              </label>
              <input
                type="text"
                id="languages"
                placeholder="Enter Languages"
                name="artistsLanguages"
                value={artistsLanguages}
                onChange={handleArtistsChange}
                className="outline-none bg-white py-2 px-4 rounded-lg text-black "
              />
            </div>
           
          </article>
          <h3 className="text-xl text-gray-400 font-serif mt-3">
            Song Details:
          </h3>
          <article className="mt-3 flex flex-col gap-4">
            {songs.map((value, index) => {
              return (
                <section
                  className="bg-slate-700 rounded-lg p-4 w-[98%]"
                  key={index}
                >
                  <h4 className="text-center text-2xl font-[Courier]">
                    Song {index + 1}
                  </h4>
                  <main className="flex flex-wrap gap-3 ">
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label
                        htmlFor="songName"
                        className="text-indigo-400 font-serif text-lg"
                      >
                        Song Title:
                      </label>
                      <input
                        type="text"
                        id="songName"
                        placeholder="Enter Song Name"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                        name="songName"
                        value={value.songName}
                        onChange={(e) => {
                          handleSongChange(e, index);
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label
                        htmlFor="songFile"
                        className="text-indigo-400 font-serif text-lg"
                      >
                        Song File:
                      </label>
                      <input
                        type="file"
                        id="songFile"
                        name="songFile"
                        onChange={(e) => {
                          handleSongFileChange(e, index);
                        }}
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:rounded-sm file:px-3 file:text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label
                        htmlFor="songThumbnail"
                        className="text-indigo-400 font-serif text-lg"
                      >
                        Song Thumbnail:
                      </label>
                      <input
                        type="file"
                        id="songThumbnail"
                        name="songThumbnail"
                        onChange={(e) => {
                          handleSongFileChange(e, index);
                        }}
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black file:bg-slate-700 file:rounded-sm file:px-3 file:text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]">
                      <label
                        htmlFor="singerName"
                        className="text-indigo-400 font-serif text-lg"
                      >
                        Singers:
                      </label>
                      <input
                        type="text"
                        id="singerName"
                        placeholder="Enter Singers Name"
                        className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                        name="songSingerName"
                        value={value.songSingerName}
                        onChange={(e) => {
                          handleSongChange(e, index);
                        }}
                      />
                    </div>
                  
                    
                    <div className="flex justify-between w-[99%]">
                      <div>
                        {songs.length - 1 === index && (
                          <input
                            type="button"
                            value="Add Song"
                            className="py-2 px-4 bg-green-600 rounded-lg cursor-pointer"
                            onClick={addSongs}
                          />
                        )}
                      </div>
                      <div>
                        {" "}
                        {songs.length > 1 && (
                          <input
                            type="button"
                            value="Remove Song"
                            className="py-2 px-4 bg-red-600 rounded-lg cursor-pointer"
                            onClick={() => {
                              removeSong(index);
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </main>
                </section>
              );
            }, [])}
          </article>
          <button className="bg-blue-600 hover:bg-blue-800 w-[98%] mt-3 py-2 rounded-lg cursor-pointer">
            Upload Artist
          </button>
        </form>
      </article>
      {isLoading && <Spinner />}
    </section>
  );
};

export default AddArtist;
