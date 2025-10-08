import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addNowPopularMovies } from "../utils/moviesSlice";

const useNowPopularMovies = () => {
  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  const NowPopularMovies = useSelector((store) => store.movies.popularMovies);

  const getNowPopularMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    console.log(json);
    dispatch(addNowPopularMovies(json.results));
  };

  useEffect(() => {
    !NowPopularMovies && getNowPopularMovies();
  }, []);
};

export default useNowPopularMovies;
