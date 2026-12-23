import { useState } from "react";
import "./navBar.css";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getSubscriptionVideos } from "../../utils/googleAuth";
import { useSelector, useDispatch } from "react-redux";
import { addVideos } from "../../utils/videoSlice";

const NavBarItem = ({ label, icon, subscriptions = [] }) => {
  const dispatch = useDispatch();
  const tokenAccess = useSelector((store) => store.auth.accessToken);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleSubscriptions = showAll
    ? subscriptions
    : subscriptions.slice(0, 10);

  const handleDropdown = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleItemClick = async (title) => {
    if (title !== "Subscriptions") return;

    if (!tokenAccess) {
      console.log("Please sign in to view your subscriptions");
      return;
    }

    if (subscriptions.length === 0) return;

    try {
      const subscriptionVideos = await getSubscriptionVideos(
        tokenAccess,
        subscriptions,
      );

      dispatch(addVideos(subscriptionVideos));
    } catch (error) {
      console.error("Failed to fetch subscription videos:", error);
    }
  };

  return (
    <div>
      <div className="navbar-item">
        <div
          style={{ display: "flex", gap: "1.5rem" }}
          onClick={() => handleItemClick(label)}
        >
          <div>{icon}</div>
          <div>{label}</div>
        </div>

        <div onClick={handleDropdown}>
          {visibleSubscriptions.length > 0 &&
            (isExpanded ? <ChevronUp /> : <ChevronDown />)}
        </div>
      </div>
      {visibleSubscriptions &&
        visibleSubscriptions.length > 0 &&
        isExpanded && (
          <div className="subscriptions">
            <ul>
              {visibleSubscriptions.map((subscription) => (
                <li className="subscription-item" key={subscription.id}>
                  <div>
                    <img
                      className="subscription-img"
                      src={subscription.snippet.thumbnails.default.url}
                    />
                  </div>
                  <div className="subscription-label">
                    {subscription.snippet.title}
                  </div>
                </li>
              ))}
              {subscriptions.length > 10 && (
                <button
                  className="subscription-item"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  {showAll ? (
                    <div style={{ display: "flex", gap: "1.5rem" }}>
                      <ChevronUp />
                      <span>Less</span>
                    </div>
                  ) : (
                    <div style={{ display: "flex", gap: "1.5rem" }}>
                      <ChevronDown />
                      <span>More</span>
                    </div>
                  )}
                </button>
              )}
            </ul>
          </div>
        )}
    </div>
  );
};

export default NavBarItem;
