import Header from "./components/Header/Header.js";
import Profile from "./components/Profile/Profile";
import data from "./data/data.json";
import SearchInput from "./components/SearchInput/SearchInput";
import MovieList from "./components/MovieList/MovieList.js";
import { Component } from "react";
import FeaturedMovie from "./components/FeaturedMovie/FeaturedMovie.js";

import "./css/style.css";
import "./scss/style.scss";
import UserDetailButton from "./components/UserDetailButton/UserDetailButton.js";
import SectionMovies from "./components/SectionMovies/SectionMovies.js";
import AddMovieForm from "./components/Forms/AddMovieForm.js";
import React from "react";

// function App() {
//   const accaunt = { name: "Alex", online: true };
//   const randomMovie =
//     data.movies[Math.floor(Math.random() * data.movies.length)];
//   return (
//     <div className="layout">
//       <Header>
//         <div class="wrapper">
//           <SearchInput />
//           <Profile {...accaunt} />
//         </div>
//       </Header>
//       <Hero movie={randomMovie} />
//       <MovieList
//         title="Popular Movies"
//         link={{ ref: "#", text: "View all" }}
//         movies={data.movies}
//       ></MovieList>
//       {/* <MovieList title="Your favourites" descr="Movies you've saved for later">
//         <ul>
//           {data.movies.length > 0 &&
//             data.movies
//               .filter((movie) => {
//                 return movie.favourites;
//               })
//               .map((movie, index) => {
//                 return <MovieCard card={movie} key={index} />;
//               })}
//         </ul>
//       </MovieList> */}
//     </div>
//   );
// }

// class App extends Component {
//   popularMoviesRef = React.createRef();
//   // Стан компонента, тепер коли оновлюємо стан буде відбуватись рендерингз актуальними змінами
//   state = {
//     accaunt: { name: "Alex", online: true },
//     randomMovie: data.movies[Math.floor(Math.random() * data.movies.length)],
//     favoriteMoviesCounter: [],
//     movies: data.movies,
//     searchQuery: "",
//   };

//   favoriteMoviesCounterToggle = (value) => {
//     console.log(value);
//     this.setState((prevState) => {
//       const favoriteMoviesCounter =
//         typeof value === "number"
//           ? prevState.favoriteMoviesCounter.filter(
//               (movie) => movie.id !== value,
//             )
//           : [...prevState.favoriteMoviesCounter, value];
//       console.log(favoriteMoviesCounter);
//       return { favoriteMoviesCounter };
//     });

//     console.log(
//       "favouriteMoviesCounterToggle",
//       this.state.favoriteMoviesCounter,
//     );
//   };

//   handleSearchChange = (inputQuery) => {
//     this.setState({ searchQuery: inputQuery });

//     if (this.state.searchQuery.trim())
//       getVisibleMovies = () => {
//         const query = this.state.searchQuery.trim().toLowerCase();
//         if (query === "") {
//           return this.state.movies;
//         } else {
//           console.log("getVisibleMovies");
//           return this.state.movies.filter((movie) =>
//             movie.name.toLowerCase().includes(query),
//           );
//         }
//       };

//     handleAddMovie = () => {
//       this.setState((prevState) => {
//         return { movies: [...prevState.movies, movie] };
//       });
//     };

//     scroleToPopularMovies = () => {
//       this.popularMoviesRef.current.scroleIntoView({
//         behavior: "smooth",
//         block: start,
//       });
//     };

//     render();
//     {
//       const favoriteMoviesIds = this.state.favoriteMoviesCounter.map(
//         (movie) => movie.id,
//       );
//       const visibleMovies = this.getVisibleMovies();

//       console.log(this.state.movies);

//       return (
//         <div className="layout">
//           <Header>
//             <div class="wrapper">
//               <SearchInput
//                 value={this.state.searchQuery}
//                 onChange={this.handleSearchChange}
//               ></SearchInput>
//               <Profile {...this.state.accaunt} />
//             </div>
//           </Header>
//           <FeaturedMovie />
//           <Hero movie={this.state.randomMovie} />
//           <SectionMovies
//             title="Popular Movies"
//             link={{ href: "#", text: "View all" }}
//           >
//             <MovieList
//               favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle}
//               movies={visibleMovies}
//               favoriteMoviesIds={favoriteMoviesIds}
//             ></MovieList>
//           </SectionMovies>

//           {/* <Trending/> */}
//           <SectionMovies
//             title="Your favourites"
//             description="Movies you've saved for later"
//           >
//             <MovieList
//               favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle}
//               movies={this.state.favoriteMoviesCounter}
//               favoriteMoviesIds={favoriteMoviesIds}
//             ></MovieList>
//           </SectionMovies>

//           <UserDetailButton
//             favouriteMoviesCounter={this.state.favoriteMoviesCounter.length}
//           />

//           <AddMovieForm handleAddMovie={this.handleAddMovie} />
//           {/* <MovieList title="Your favourites" descr="Movies you've saved for later">
//         <ul>
//           {data.movies.length > 0 &&
//             data.movies
//               .filter((movie) => {
//                 return movie.favourites;
//               })
//               .map((movie, index) => {
//                 return <MovieCard card={movie} key={index} />;
//               })}
//         </ul>
//       </MovieList> */}
//         </div>
//       );
//     }
//   };
// }
// export default App;

class App extends Component {
  //? Коли ми будемо оновлювати стан -- буде відбуватися ререндер з актуальними змінами

  popularMoviesRef = React.createRef();

  //? Стан копмонента
  state = {
    account: {
      name: "Alex",
      online: true,
    },
    favoriteMoviesCounter: [],
    movies: data.movies,
    searchQuery: "",
    movieListDB: [],
    error: "",
  };

  favoriteMoviesCounterToggle = (value) => {
    console.log(value);

    this.setState((prevState) => {
      const favoriteMoviesCounter =
        typeof value === "number"
          ? prevState.favoriteMoviesCounter.filter(
              (movie) => movie.id !== value,
            )
          : [...prevState.favoriteMoviesCounter, value];
      return { favoriteMoviesCounter };
    });

    console.log(
      "this.state.favoriteMoviesCounter: ",
      this.state.favoriteMoviesCounter,
    );
  };

  getVisibleMovies = () => {
    const query = this.state.searchQuery.trim().toLowerCase();

    if (query === "") {
      return this.state.movies;
    } else {
      console.log("getVisibleMovies");
      return this.state.movies.filter((movie) =>
        movie.name.toLowerCase().includes(query),
      );
    }
  };

  scroleToPopularMovies = () => {
    this.popularMoviesRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  handleSearchChange = (inputQuery) => {
    this.setState({ searchQuery: inputQuery });

    if (this.state.searchQuery.trim()) {
      this.scroleToPopularMovies();
    }
  };

  handleAddMovie = (movie) => {
    this.setState((prevState) => {
      return { movies: [...prevState.movies, movie] };
    });
  };

  componentDidMount() {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZmRmZWMxOGZhMTNmMDA4MjUyNzgwYTg5ZTdmOGE5ZCIsIm5iZiI6MTc4NDkwOTE2Mi4zNiwic3ViIjoiNmE2MzhkNmEwZmU0ZTI3Y2QzMDc2MDdkIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.4lfM62YH-6xuNSOozWEfRCPXMP7w6bxYOyzKVmw9bOA",
      },
    };

    fetch("https://api.themoviedb.org/3/account/23482999/lists?page=1", options)
      .then((res) => res.json())
      .then((res) => console.log(res))
      .catch((err) => console.error(err));
  }

  render() {
    const favoriteMoviesIds = this.state.favoriteMoviesCounter.map(
      (movie) => movie.id,
    );

    const visibleMovies = this.getVisibleMovies();

    return (
      <div className="layout">
        <Header>
          <div className="wrapper">
            <SearchInput
              value={this.state.searchQuery}
              onChange={this.handleSearchChange}
            />
            <Profile {...this.state.account} />
          </div>
        </Header>
        <FeaturedMovie></FeaturedMovie>

        <SectionMovies
          sectionRef={this.popularMoviesRef}
          title="Popular Movies"
          link={{ href: "#", text: "View all" }}
        >
          <MovieList
            favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle}
            movies={visibleMovies}
            favoriteMoviesIds={favoriteMoviesIds}
          ></MovieList> 
        </SectionMovies>

        {/* <Trending /> */}
        <SectionMovies
          title="Favorite Movies"
          description={"Movies you've saved for later"}
        >
          <MovieList
            favoriteMoviesCounterToggle={this.favoriteMoviesCounterToggle}
            movies={this.state.favoriteMoviesCounter}
            favoriteMoviesIds={favoriteMoviesIds}
          ></MovieList>
        </SectionMovies>

        {/* <SectionMovies title="Trending Now">
          <TrendingList movies={this.state.movies}></TrendingList>
        </SectionMovies> */}

        <UserDetailButton
          favoritesMoviesCount={this.state.favoriteMoviesCounter.length}
        />

        <AddMovieForm handleAddMovie={this.handleAddMovie} />

        {/* <Footer></Footer> */}
      </div>
    );
  }
}

export default App;
