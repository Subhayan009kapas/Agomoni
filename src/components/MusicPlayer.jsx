import {
  Shuffle,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Repeat,
  Volume2,
} from "lucide-react";

function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);

  const remainingSeconds = Math.floor(
    seconds % 60
  );

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

function MusicPlayer({
  player,
  isPlaying,
  currentTime,
  duration,
  volume,
  isShuffled,
  isLooping,
  onPlayPause,
  onPrevious,
  onNext,
  onShuffle,
  onRepeat,
  onVolumeChange,
  onSeek,
}) {
  if (!player) {
    return null;
  }

  let videoData = {};

  try {
    videoData = player.getVideoData() || {};
  } catch {
    videoData = {};
  }

  const title =
    videoData.title || "Agomoni Puja Collection";

  const channel =
    videoData.author || "Bengali Puja Collection";

  const videoId =
    videoData.video_id || "";

  const thumbnail = videoId
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : "";

  const progress =
    duration > 0
      ? (currentTime / duration) * 100
      : 0;

  return (
    <div className="music-player">

      {/* SONG INFO */}

      <div className="song-info">

        <div className="album-art">

          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
            />
          ) : (
            "🪔"
          )}

        </div>

        <div className="song-text">

          <h3>
            {title}
          </h3>

          <p>
            {channel}
          </p>

        </div>

      </div>


      {/* CONTROLS */}

      <div className="player-controls">

        <button
          className={isShuffled ? "active-control" : ""}
          onClick={onShuffle}
          title="Shuffle"
        >
          <Shuffle size={18} />
        </button>


        <button
          onClick={onPrevious}
          title="Previous"
        >
          <SkipBack size={21} />
        </button>


        <button
          className="main-play"
          onClick={onPlayPause}
          title={isPlaying ? "Pause" : "Play"}
        >

          {isPlaying ? (
            <Pause
              size={21}
              fill="currentColor"
            />
          ) : (
            <Play
              size={21}
              fill="currentColor"
            />
          )}

        </button>


        <button
          onClick={onNext}
          title="Next"
        >
          <SkipForward size={21} />
        </button>


        <button
          className={isLooping ? "active-control" : ""}
          onClick={onRepeat}
          title="Repeat playlist"
        >
          <Repeat size={18} />
        </button>

      </div>


      {/* PROGRESS */}

      <div className="progress-section">

        <span className="time">
          {formatTime(currentTime)}
        </span>


        <input
          className="progress-slider"
          type="range"
          min="0"
          max={duration || 0}
          value={Math.min(
            currentTime,
            duration || 0
          )}
          onChange={(event) =>
            onSeek(
              Number(event.target.value)
            )
          }
          style={{
            "--progress":
              `${progress}%`,
          }}
        />


        <span className="time">
          {formatTime(duration)}
        </span>

      </div>


      {/* VOLUME */}

      <div className="player-volume">

        <Volume2 size={17} />

        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(event) =>
            onVolumeChange(
              Number(event.target.value)
            )
          }
        />

      </div>

    </div>
  );
}

export default MusicPlayer;