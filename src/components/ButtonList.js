import Button from "./Button";

const list = [
  "All",
  "Movie",
  "Cricket",
  "Dance",
  "Songs",
  "Gaming",
  "Drawing",
  "News",
  "Mixes",
  "Katrina",
  "Comedy",
  "Cosmetics",
  "Garba",
  "Live",
  "Podcast",
  "Coding",
  "Trailers",
  "Software Engineering",
  "Dramedy",
  "Horror Movie",
  "Romatic Movie",
  "Playlist",
  "Kareena",
  "Tapsi",
  "Nikita",
];
const ButtonList = () => {
  return (
    <div className="buttons-container">
      {list.map((val) => (
        <div key={val} className="suggestion-button">
          <Button name={val} />
        </div>
      ))}
    </div>
  );
};

export default ButtonList;
