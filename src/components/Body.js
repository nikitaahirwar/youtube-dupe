import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Header from "./header/Header";
import { useSelector } from "react-redux";
import "./index.css";

const Body = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  return (
    <div className="body-container">
      <Header />
      <div className="main-container">
        <aside className={`sidebar ${isMenuOpen ? "" : "sidebar-collapsed"}`}>
          <NavBar />
        </aside>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Body;
