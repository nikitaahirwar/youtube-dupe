import ButtonList from "./ButtonList";
import VideoContainer from "./videos/VideoContainer";

const Main = () => {
  return (
    <div className="flex flex-col min-h-0">
      <ButtonList />
      <VideoContainer />
    </div>
  );
};

export default Main;
