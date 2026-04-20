import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import styles from "./App.module.scss";
import { AppContextProvider } from "./Context";
import Canopee from "./componants/Cottages/Visite/Canopee/Canopee";
import Etangs from "./componants/Cottages/Visite/Etangs/Etangs";
import Galets from "./componants/Cottages/Visite/Galets/Galets";
import Goeland from "./componants/Cottages/Visite/Goeland/Goeland";
import Herbier from "./componants/Cottages/Visite/Herbier/Herbier";
import Heron from "./componants/Cottages/Visite/Heron/Heron";
import Lotus from "./componants/Cottages/Visite/Lotus/Lotus";
import Marais from "./componants/Cottages/Visite/Marais/Marais";
import Nautic from "./componants/Cottages/Visite/Nautic/Nautic";
import Nid from "./componants/Cottages/Visite/Nid/Nid";
import Restaurant from "./componants/Cottages/Visite/Restaurant/Restaurant";
import { Footer } from "./componants/Footer/Footer";
import { Header } from "./componants/Header/Header";
import { Home } from "./componants/Home/Home";
import Transition from "./componants/Transition/Transition";

function App() {
  return (
    <AppContextProvider>
      {/* <Etangs /> */}
      <Router>
        <Transition />
        <div className={`${styles.main}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/etangs" element={<Etangs />} />
            <Route path="/galets" element={<Galets />} />
            <Route path="/marais" element={<Marais />} />
            <Route path="/herbier" element={<Herbier />} />
            <Route path="/canopee" element={<Canopee />} />
            <Route path="/lotus" element={<Lotus />} />
            <Route path="/goeland" element={<Goeland />} />
            <Route path="/nautic" element={<Nautic />} />
            <Route path="/nid" element={<Nid />} />
            <Route path="/heron" element={<Heron />} />
            <Route path="/restaurant" element={<Restaurant />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AppContextProvider>
  );
}

export default App;
