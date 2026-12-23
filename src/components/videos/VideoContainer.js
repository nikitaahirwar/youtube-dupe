import { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../../utils/constant";
import VideoCard, { AddVideoCard } from "./VideoCard";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "./video.css";
import { addVideos } from "../../utils/videoSlice";

const VideoContainer = () => {
  const dispatch = useDispatch();
  const videos = useSelector((store) => store.video.videos);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    const data = await fetch(YOUTUBE_VIDEOS_API);
    const json = await data.json();
    dispatch(addVideos(json.items));
  };

  return (
    <div className="video-container">
      {/* {videos[0] && <AddVideoCard info={videos[0]} />} */}

      {videos.length < 1 ? (
        <div>loading</div>
      ) : (
        videos?.map((video) => (
          <Link key={video.id} to={"/watch?v=" + video.id}>
            <VideoCard info={video} />
          </Link>
        ))
      )}
    </div>
  );
};

export default VideoContainer;
