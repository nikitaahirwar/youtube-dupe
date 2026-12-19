import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Header from "./header/Header";
import { useSelector } from "react-redux";

const Body = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  return (
    <div className="h-screen flex flex-col overflow-y-hidden">
      <Header />
      <div className="flex flex-1 min-h-0">
        <aside className={`shrink-0 h-full ${isMenuOpen ? "w-60" : "w-20"}`}>
          <NavBar />
        </aside>
        <main className="flex-1 flex flex-col min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Body;
