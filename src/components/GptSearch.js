import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";
import { NETFLIX_BG_LOGO } from "../utils/constants";

const GptSearch = () => {
  return (
    <div className="relative min-h-screen">
      <img
        src={NETFLIX_BG_LOGO}
        alt="Background"
        className="fixed inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/40 to-black/10" />
      <GptSearchBar />
      <GptMovieSuggestions />
    </div>
  );
};

export default GptSearch;
