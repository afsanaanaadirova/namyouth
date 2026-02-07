import Layout from "./components/layout/public/Layout";
import { Outlet } from "react-router-dom";
import { ScrollRestoration } from "react-router-dom";
import { useLocation } from "react-router-dom";

function App() {
  const location = useLocation()
  const locationParse = location.pathname.split("/")
  return (
    <div className="App">
      <Layout>
        {locationParse[1]==="chapters" || locationParse[1]==="myCabinet" || locationParse[1] === "opportunities" ? "" :<ScrollRestoration/>}
        {/* <ScrollRestoration/> */}
        <Outlet />
      </Layout>
    </div>
  );
}

export default App;
