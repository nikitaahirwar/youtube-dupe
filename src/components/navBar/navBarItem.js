import { useState } from "react";
import "./navBar.css";
import { ChevronDown, ChevronUp } from "lucide-react";

const NavBarItem = ({
  label,
  icon,
  subItems = [],
  isMenuOpen,
  hasDropdown = false,
  onClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? subItems : subItems.slice(0, 10);

  const handleItemClick = () => {
    onClick?.();
  };

  return (
    <div>
      <div className="navbar-item">
        <div className="navbar-item-content" onClick={handleItemClick}>
          <div>{icon}</div>
          {isMenuOpen && <div>{label}</div>}
        </div>

        {isMenuOpen && hasDropdown && subItems.length > 0 && (
          <button
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </button>
        )}
      </div>

      {isMenuOpen && isExpanded && subItems.length > 0 && (
        <div className="subscriptions">
          <ul>
            {visibleItems.map((item) => {
              const isSubscription = Boolean(item.snippet);
              const Icon = item.icon;

              return (
                <li className="subscription-item" key={item.id || item.label}>
                  <div>
                    {isSubscription ? (
                      <img
                        className="subscription-img"
                        src={item.snippet.thumbnails?.default?.url}
                        alt={item.snippet.title}
                      />
                    ) : (
                      Icon && <Icon size={22} />
                    )}
                  </div>

                  <div className="subscription-label">
                    {isSubscription ? item.snippet.title : item.label}
                  </div>
                </li>
              );
            })}
          </ul>

          {subItems.length > 10 && (
            <button
              className="subscription-item"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? <ChevronUp /> : <ChevronDown />}
              <span>{showAll ? "Less" : "More"}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default NavBarItem;
