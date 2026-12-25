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

const mainNavItems = [
  { label: "Home", icon: Home, path: "/" },
  { label: "Shorts", icon: CirclePlay, path: "/shorts" },
  { label: "Subscriptions", icon: PlaySquare, hasDropdown: true },
  { label: "You", icon: UserCircle, hasDropdown: true },
];

const userItems = [
  { label: "Your channel", icon: UserSquare2 },
  { label: "History", icon: History },
  { label: "Playlists", icon: ListVideo },
  { label: "Watch later", icon: Clock },
  { label: "Liked videos", icon: ThumbsUp },
  { label: "Your videos", icon: VideoIcon },
  { label: "Downloads", icon: ArrowDownToLine },
];

const NavBar = ({ subscriptions, onSubscriptionsClick }) => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  const renderNavItem = (item) => {
    const Icon = item.icon;

    const navItem = (
      <NavBarItem
        label={item.label}
        icon={<Icon size={22} />}
        isMenuOpen={isMenuOpen}
        subItems={
          item.label === "Subscriptions"
            ? subscriptions
            : item.label === "You"
              ? userItems
              : []
        }
        hasDropdown={item.hasDropdown}
        onClick={
          item.label === "Subscriptions" ? onSubscriptionsClick : undefined
        }
      />
    );

    return item.path ? (
      <Link to={item.path} key={item.label}>
        {navItem}
      </Link>
    ) : (
      <div key={item.label}>{navItem}</div>
    );
  };

  return (
    <aside className={isMenuOpen ? "menu-open-aside" : "menu-closed-aside"}>
      {mainNavItems.map(renderNavItem)}
    </aside>
  );
};

export default NavBar;
