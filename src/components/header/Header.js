import {
  Menu,
  Bell,
  Search,
  Plus,
  LogInIcon,
  Languages,
  CircleUserRound,
} from "lucide-react";
import { YOUTUBE_SEARCH_API, YOUTUBE_VIDEOS_API } from "../../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../../utils/appSlice";
import { useEffect, useState } from "react";
import { cacheResults } from "../../utils/searchSlice";
import { useNavigate } from "react-router-dom";
import "./header.css";

const Header = ({ onGoogleLogin, onLogout }) => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchCache = useSelector((store) => store.search);
  const isAuthenticated = useSelector((store) => store.auth.isAuthenticated);
  const user = useSelector((store) => store.auth.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 500);
    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  useEffect(() => {
    if (!isAuthenticated) {
      setShowProfileMenu(false);
    }
  }, [isAuthenticated]);

  const getSearchSuggestions = async () => {
    try {
      const data = await fetch(
        YOUTUBE_SEARCH_API + encodeURIComponent(searchQuery),
      );
      if (!data.ok) {
        throw new Error("Failed to fetch search suggestions");
      }
      const json = await data.json();
      setSuggestions(json[1]);
      dispatch(
        cacheResults({
          [searchQuery]: json[1],
        }),
      );
    } catch (error) {
      console.error("Search suggestions error:", error);
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setShowSuggestions(false);
    navigate(`/search?results=${encodeURIComponent(suggestion)}`);
  };

  return (
    <div className="header-container">
      <div className="logo-container">
        <button onClick={() => dispatch(toggleMenu())}>
          <Menu />
        </button>
        <img
          className="youtube-img"
          src="/youtube-logo.jpg"
          alt="youtube logo"
        />
      </div>
      <div className="search-container">
        <div className="search-input-container">
          <input
            type="text"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />
          <button
            className="search-button"
            onClick={() => handleSuggestionClick(searchQuery)}
          >
            <Search />
          </button>
        </div>
        {suggestions.length > 0 && showSuggestions && searchQuery && (
          <div className="suggestions-dropdown">
            <ul>
              {suggestions?.map((suggestion) => (
                <li
                  key={suggestion}
                  className="suggestion-item"
                  onMouseDown={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="user-container">
        {isAuthenticated ? (
          <>
            <button className="create-button">
              <Plus />
              <span>Create</span>
            </button>
            <Bell />
            <div
              className="profile-wrapper"
              tabIndex={0}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setShowProfileMenu(false);
                }
              }}
            >
              <button onClick={() => setShowProfileMenu((prev) => !prev)}>
                <img
                  className="user-photo"
                  alt={user?.name}
                  src={user?.picture}
                  referrerPolicy="no-referrer"
                />
              </button>
              {showProfileMenu && (
                <div className="profile-dropdown">
                  <div className="profile-info">
                    <img
                      className="user-photo-info"
                      alt={user?.name}
                      src={user?.picture}
                      referrerPolicy="no-referrer"
                    />
                    <div className="profile-details">
                      <div className="profile-name">{user?.name}</div>
                      <div className="profile-email">{user?.email}</div>
                    </div>
                  </div>
                  <div className="profile-divider"></div>
                  <button onClick={onLogout} className="button-options">
                    <LogInIcon />
                    Sign out
                  </button>
                  <button className="button-options">
                    <Languages />
                    Display language: English
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <button onClick={onGoogleLogin} className="sign-in-button">
            <CircleUserRound />
            Sign in
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;
