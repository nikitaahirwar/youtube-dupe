const VideoCard = ({ info }) => {
  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="video-card-container">
      <img
        className="rounded-lg w-full h-[80%]"
        alt="thumbnail"
        src={thumbnails.medium.url}
      />
      <div>
        <div className="font-bold py-2">{title}</div>
        <div>
          {channelTitle}-{statistics?.viewCount} views
        </div>
      </div>
    </div>
  );
};

export const AddVideoCard = ({ info }) => {
  return (
    <div className="p-1 m-1 border border-red-900">
      <VideoCard info={info} />
    </div>
  );
};

export default VideoCard;
