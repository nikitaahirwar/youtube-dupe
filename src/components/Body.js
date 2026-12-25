import { Outlet } from "react-router-dom";
import NavBar from "./navBar/NavBar";
import Header from "./header/Header";
import { useSelector, useDispatch } from "react-redux";
import "./index.css";
import {
  googleLogin,
  getSubscriptions,
  getUserProfile,
  getSubscriptionVideos,
} from "../utils/googleAuth";
import { useState } from "react";
import { setAccessToken, logout, setUser } from "../utils/authSlice";
import { YOUTUBE_VIDEOS_API } from "../utils/constant";
import { addVideos } from "../utils/videoSlice";

const Body = () => {
  const dispatch = useDispatch();

  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  const accessToken = useSelector((store) => store.auth.accessToken);
  const [subscriptions, setSubscriptions] = useState([]);

  const handleGoogleLogin = () => {
    googleLogin(async (accessToken) => {
      dispatch(setAccessToken(accessToken));

      try {
        const [subscriptionsData, userData] = await Promise.all([
          getSubscriptions(accessToken),
          getUserProfile(accessToken),
        ]);

        setSubscriptions(subscriptionsData);
        console.log("user data", userData);
        dispatch(setUser(userData));
      } catch (error) {
        console.error("Login data fetching failed:", error);
      }
    });
  };

  const handleSubscriptionsClick = async () => {
    if (!accessToken || subscriptions.length === 0) {
      return;
    }

    try {
      const videos = await getSubscriptionVideos(accessToken, subscriptions);

      dispatch(addVideos(videos));
    } catch (error) {
      console.error("Failed to fetch subscription videos:", error);
    }
  };

  const handleLogout = async () => {
    dispatch(logout());
    setSubscriptions([]);

    try {
      const response = await fetch(YOUTUBE_VIDEOS_API);

      if (!response.ok) {
        throw new Error("Failed to fetch videos");
      }

      const json = await response.json();
      dispatch(addVideos(json.items));
    } catch (error) {
      console.error("Failed to load home videos:", error);
    }
  };

  return (
    <div className="body-container">
      <Header onGoogleLogin={handleGoogleLogin} onLogout={handleLogout} />

      <div className="main-container">
        <aside className={`sidebar ${isMenuOpen ? "" : "sidebar-collapsed"}`}>
          <NavBar
            subscriptions={subscriptions}
            onSubscriptionsClick={handleSubscriptionsClick}
          />
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Body;
