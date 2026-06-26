import Header from "../Header/Header";
import Chat from "../../Chat";

import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">

      <Header />

      <main>

        <Chat />

      </main>

    </div>
  );
}
