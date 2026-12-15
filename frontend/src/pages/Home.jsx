import { useEffect, useState, useRef } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import MovieCard from "../components/Moviecard";
import "../css/Home.css";
import Chat from "../components/chatbox"


function Home({ isChatOpen }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [homeMovies, setHomeMovies] = useState([]);
    const [searchedMovies, setSearchedMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                setLoading(true);
                const popularMovies = await getPopularMovies();
                setHomeMovies(popularMovies);

                await new Promise((resolve) => setTimeout(resolve, 3000));
            } catch (err) {
                setError("Failed to Load movies...");
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        loadPopularMovies();
    }, []);



    const ws = useRef(null);

    useEffect(() => {
        ws.current = new WebSocket("ws://localhost:8000/ws");

        ws.current.onopen = () => {
            console.log("WebSocket connected");
        };

        ws.current.onmessage = (event) => {
            const action = JSON.parse(event.data);

            console.log("Received:", action);

            if (action.type === "search_movie") {
                // setSearchQuery(action.query);

                typeAndSearch(action.query);
            }
        };

        ws.current.onclose = () => {
            console.log("WebSocket disconnected");
        };

        return () => ws.current?.close();
    }, []);

    async function typeAndSearch(query) {
        setSearchQuery("");

        for (const char of query) {
            setSearchQuery(prev => prev + char);

            await new Promise(resolve =>
                setTimeout(resolve, 1000)
            );
        }

        //await handleSearch(query);
    }

    const handleSearch = async (query) => {

        if (!query.trim()) return;
        if (loading) return;

        try {
            setLoading(true);
            const searchResults = await searchMovies(query);
            setSearchedMovies(searchResults);
            setError(null);

            await new Promise((resolve) => setTimeout(resolve, 3000));
        } catch (err) {
            console.log(err);
            setError("Failed to search movies...");
        } finally {
            setLoading(false);
        }
    };


    // If there is text in the search box and we have searched results, show them. Otherwise, show home movies.
    const moviesToDisplay = searchQuery.trim() && searchedMovies.length > 0
        ? searchedMovies
        : homeMovies;

    return (
        <div className="home">
            <div className={`chat-drawer ${isChatOpen ? "open" : ""}`}>
                <Chat />
            </div>

            <form onSubmit={(e) => {
                e.preventDefault();
                handleSearch(searchQuery);
            }} className="search-form">
                <input
                    value={searchQuery}
                    // If the user backspaces and clears out the input box, 
                    // we immediately wipe out old search results to show home movies again
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (!e.target.value.trim()) {
                            setSearchedMovies([]);
                        }
                    }}
                    type='text'
                    placeholder="Search for movies..."
                    className="search-input"
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <div className="loading"></div>
            ) : (
                <div className="movies-grid">
                    {/* FIX 3: Map over your dynamic array variable instead of the non-existent 'movies' */}
                    {moviesToDisplay.map(movie => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            )}

        </div>
    );
}

export default Home;
