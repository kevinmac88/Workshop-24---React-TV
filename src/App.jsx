import { useState } from "react";
import { tvShows } from "./shows/data";
import ShowSelection from "./shows/ShowSelection";
import ShowDetails from "./shows/ShowDetails";

export default function App() {
  //from canvas rubric: app imports array from data into a state variable:
  const [shows] = useState(tvShows);

  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <>
      <header>
        {/* shows = data to render, setSelectedShow = callback to update shared state */}
        <ShowSelection
          shows={shows}
          selectedShow={selectedShow}
          setSelectedShow={setSelectedShow}
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
