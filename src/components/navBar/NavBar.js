import {
  Home,
  CirclePlay,
  UserSquare2,
  UserCircle,
  History,
  ListVideo,
  Clock,
  ThumbsUp,
  VideoIcon,
  ArrowDownToLine,
  PlaySquare,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import NavBarItem from "./navBarItem";

const NavBar = ({ subscriptions }) => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  if (!isMenuOpen) {
    return (
      <div className="py-1 md:p-2">
        <Link to="/">
          <NavBarItem icon={<Home size={22} />} />
        </Link>
        <div>
          <NavBarItem icon={<CirclePlay size={22} />} />
        </div>
        <div>
          <NavBarItem
            icon={<PlaySquare size={22} />}
            subscriptions={subscriptions}
          />
        </div>
        <div>
          <NavBarItem icon={<UserCircle size={22} />} />
        </div>
      </div>
    );
  }
  return (
    <div>
      <aside>
        <div className="py-4 px-4">
          <Link to="/">
            <NavBarItem icon={<Home size={22} />} label="Home" />
          </Link>
          <div>
            <NavBarItem icon={<CirclePlay size={22} />} label="Shorts" />
          </div>
          <div>
            <NavBarItem
              icon={<PlaySquare size={22} />}
              label="Subscriptions"
              subscriptions={subscriptions}
            />
          </div>
          <div>
            <NavBarItem icon={<UserCircle size={22} />} label="You" />
          </div>
          <ul>
            <li className="flex p-2 gap-2">
              <NavBarItem
                icon={<UserSquare2 size={22} />}
                label="Your channel"
              />
            </li>
            <li className="flex p-2 gap-2">
              <NavBarItem icon={<History size={22} />} label="History" />
            </li>
            <li className="flex p-2 gap-2">
              <NavBarItem icon={<ListVideo size={22} />} label="Playlists" />
            </li>
            <li className="flex p-2 gap-2">
              <NavBarItem icon={<Clock size={22} />} label="Watch later" />
            </li>
            <li className="flex p-2 gap-2">
              <NavBarItem icon={<ThumbsUp size={22} />} label="Liked videos" />
            </li>
            <li className="flex p-2 gap-2">
              <NavBarItem icon={<VideoIcon size={22} />} label="Your videos" />
            </li>
            <li className="flex p-2 gap-2">
              <NavBarItem
                icon={<ArrowDownToLine size={22} />}
                label="Downloads"
              />
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default NavBar;
