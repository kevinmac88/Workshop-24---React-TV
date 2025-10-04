import { useState, useEffect } from "react";
import "./shows.css";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show }) {
  //keep selected episode in a local state variable
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  // useEffect: whenever the *show* changes, reset the episode selection.
  useEffect(() => {
    setSelectedEpisode(null);
  }, [show]);

  if (!show) {
    return <p>Please select a show.</p>;
  }

  return (
    <div className="show-details">
      <EpisodeList
        name={show.name}
        episodes={show.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      />
      <EpisodeDetails episode={selectedEpisode} />
    </div>
  );
}
