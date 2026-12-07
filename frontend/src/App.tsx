import React from "react";
import "./App.css";
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import logo from "./logo.svg";

import {
  IonApp,
  IonButton,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonTitle
} from "@ionic/react";
import { logOutOutline } from "ionicons/icons";
import { Analytics } from "@vercel/analytics/react";

import {
  BrowserRouter,
  Route,
  Routes,
  matchPath,
  useLocation
} from "react-router-dom";
import { connect } from "react-redux";
import { AppState } from "./store";
import { logout } from "./store/auth/actions";
import { i18n } from "./i18n";
import { ParentView } from "./components/parent";
import { ChildView } from "./components/child";
import { Login } from "./components/login";

interface AppProps {
  loggedIn: boolean;
  logout: typeof logout;
}

const App = (props: AppProps) => {
  const location = useLocation();
  const isChildView =
    matchPath({ path: "/t/:timerId", end: false }, location.pathname) !== null;
  return (
    <IonApp>
      <Analytics />
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton />
          </IonButtons>
          <IonTitle>
            <img src={logo} className="zeitum-logo" alt="logo" />
            zeitum
          </IonTitle>
          {props.loggedIn && !isChildView && (
            <IonButtons slot="end">
              <IonButton
                aria-label={i18n._("Logout")}
                onClick={() => props.logout()}
              >
                <IonIcon slot="icon-only" icon={logOutOutline} />
              </IonButton>
            </IonButtons>
          )}
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <Routes>
          <Route path="/t/:timerId" element={<ChildView />} />
          <Route
            path="*"
            element={props.loggedIn ? <ParentView /> : <Login />}
          />
        </Routes>
      </IonContent>

      <IonFooter>
        <IonToolbar>
          <div className="commit-hash">
            <code>{import.meta.env.VITE_COMMIT_HASH}</code>
          </div>
        </IonToolbar>
      </IonFooter>
    </IonApp>
  );
};

const mapStateToProps = (state: AppState) => ({
  loggedIn: state.auth.isLoggedIn === true
});

const ConnectedApp = connect(mapStateToProps, { logout })(App);

const AppWithRouter = () => (
  <BrowserRouter>
    <ConnectedApp />
  </BrowserRouter>
);

export default AppWithRouter;
