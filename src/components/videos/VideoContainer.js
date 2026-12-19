import { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../../utils/constant";
import VideoCard, { AddVideoCard } from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    const data = await fetch(YOUTUBE_VIDEOS_API);
    const json = await data.json();
    setVideos(json.items);
  };

  return (
    <div className="overflow-y-auto">
      <div className="grid grid-cols-3 gap-4 p-4">
        {/* {videos[0] && <AddVideoCard info={videos[0]} />} */}
        {videos?.map((video) => (
          <Link key={video.id} to={"/watch?v=" + video.id}>
            <VideoCard info={video} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default VideoContainer;
