import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import HeroComponent from './Portofolio/HeroComponent';
import AboutMeComponent from './AboutMe/AboutMeComponent';
import SkillsComponent from './Portofolio/SkillsComponent';
import PortfolioComponent from './Portofolio/PortfolioComponent';
import FooterComponent from './Component/FooterComponent';
import LoginComponent from './Login/LoginComponent';
import RegisterComponent from './RegisterComponent';
import { BrowserRouter as RouterBrowser,Routes, Route, Link} from 'react-router-dom';
import NavBar from './Component/NavBar';
import NotFound from './Component/NotFound';
import AllMovies from './MoviesComponent/AllMovies';
import MovieDetails from './MoviesComponent/MovieDetails';
import FavoritesMovies from './MoviesComponent/FavouritesMovies';
import { Switch } from 'react-router-dom/cjs/react-router-dom.min';
import ToDoComponent from './ToDo/ToDoComponent';
import { Provider } from "react-redux";
import store from "./Redux/store";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {
    <Provider store={store}>
    <RouterBrowser>
      <NavBar/>
      <Switch>
        <Route path="/" component={HeroComponent} exact />
        <Route path="/portfolio" component={PortfolioComponent}exact />
        <Route path="/login" component={LoginComponent} exact />
        <Route path="/register" component={RegisterComponent} exact />
        <Route path="/movies" component={AllMovies} exact />
        <Route path="/movie/:id" component={MovieDetails} exact />
        <Route path="/favouritesMovies" component={FavoritesMovies} exact />
        <Route path="/todo" component={ToDoComponent} exact />
        <Route path="/*" component={NotFound} />
      </Switch>
    </RouterBrowser>
    </Provider>
    /* <HeroComponent />
    <AboutMeComponent />
    <SkillsComponent />
    <PortfolioComponent />
    <FooterComponent/> */
    // <LoginComponent/>
   //RegisterComponent/>
    }

    {/* <App /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
