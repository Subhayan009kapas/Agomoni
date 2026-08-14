import { useCallback, useEffect, useRef, useState } from "react";

import {
  Volume2,
  VolumeX,
  Share2,
} from "lucide-react";

import YouTubePlayer from "./components/YouTubePlayer";
import MusicPlayer from "./components/MusicPlayer";

import "./App.css";

function App() {

  const playerRef = useRef(null);

  const progressTimerRef = useRef(null);


  const [player, setPlayer] = useState(null);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [isMuted, setIsMuted] =
    useState(false);

  const [volume, setVolume] =
    useState(75);

  const [currentTime, setCurrentTime] =
    useState(0);

  const [duration, setDuration] =
    useState(0);

  const [isShuffled, setIsShuffled] =
    useState(false);

  const [isLooping, setIsLooping] =
    useState(false);


  /*
   * PLAYER READY
   */

  const handlePlayerReady = useCallback(
    (ytPlayer) => {

      playerRef.current = ytPlayer;

      setPlayer(ytPlayer);

      ytPlayer.setVolume(75);

    },
    []
  );


  /*
   * PLAYER STATE
   */

  const handleStateChange = useCallback(
    (event) => {

      if (!window.YT) {
        return;
      }

      switch (event.data) {

        case window.YT.PlayerState.PLAYING:

          setIsPlaying(true);

          break;


        case window.YT.PlayerState.PAUSED:

          setIsPlaying(false);

          break;


        case window.YT.PlayerState.ENDED:

          setIsPlaying(false);

          break;


        case window.YT.PlayerState.CUED:

          setIsPlaying(false);

          break;


        default:

          break;

      }

    },
    []
  );


  /*
   * PROGRESS TIMER
   */

  useEffect(() => {

    if (!player) {
      return;
    }

    progressTimerRef.current =
      window.setInterval(() => {

        try {

          const current =
            player.getCurrentTime();

          const total =
            player.getDuration();

          setCurrentTime(current || 0);

          setDuration(total || 0);

        } catch {
          // Player not ready yet
        }

      }, 500);


    return () => {

      if (progressTimerRef.current) {

        clearInterval(
          progressTimerRef.current
        );

      }

    };

  }, [player]);


  /*
   * PLAY / PAUSE
   */

  const handlePlayPause = () => {

    if (!player) {
      return;
    }

    if (isPlaying) {

      player.pauseVideo();

    } else {

      player.playVideo();

    }

  };


  /*
   * PREVIOUS
   */

  const handlePrevious = () => {

    if (!player) {
      return;
    }

    player.previousVideo();

  };


  /*
   * NEXT
   */

  const handleNext = () => {

    if (!player) {
      return;
    }

    player.nextVideo();

  };


  /*
   * SHUFFLE
   */

  const handleShuffle = () => {

    if (!player) {
      return;
    }

    const nextValue =
      !isShuffled;

    player.setShuffle(
      nextValue
    );

    setIsShuffled(
      nextValue
    );

  };


  /*
   * REPEAT
   */

  const handleRepeat = () => {

    if (!player) {
      return;
    }

    const nextValue =
      !isLooping;

    player.setLoop(
      nextValue
    );

    setIsLooping(
      nextValue
    );

  };


  /*
   * VOLUME
   */

  const handleVolumeChange = (
    newVolume
  ) => {

    if (!player) {
      return;
    }

    setVolume(
      newVolume
    );

    player.setVolume(
      newVolume
    );

    if (newVolume === 0) {

      player.mute();

      setIsMuted(true);

    } else {

      player.unMute();

      setIsMuted(false);

    }

  };


  /*
   * TOP SOUND BUTTON
   */

  const handleSoundToggle = () => {

    if (!player) {
      return;
    }

    if (isMuted) {

      player.unMute();

      player.setVolume(
        volume || 75
      );

      setIsMuted(false);

      if (!isPlaying) {
        player.playVideo();
      }

    } else {

      player.mute();

      setIsMuted(true);

    }

  };


  /*
   * SEEK
   */

  const handleSeek = (
    seconds
  ) => {

    if (!player) {
      return;
    }

    player.seekTo(
      seconds,
      true
    );

  };


  /*
   * SHARE
   */

  const handleShare = async () => {

    if (navigator.share) {

      try {

        await navigator.share({
          title: "Agomoni",
          text:
            "মা আসছেন... Experience the sound of Bengal.",
          url:
            window.location.href,
        });

      } catch {
        // User cancelled
      }

    } else {

      try {

        await navigator.clipboard.writeText(
          window.location.href
        );

        alert(
          "Agomoni link copied!"
        );

      } catch {

        alert(
          "Unable to copy link."
        );

      }

    }

  };


  return (

    <main className="agomoni">

      {/* =========================
          BACKGROUND
      ========================== */}

      <img
        src="/images/agomoni-bg.png"
        alt="Durga Puja village"
        className="agomoni-background"
      />


      <div className="image-overlay"></div>


      {/* =========================
          HEADER
      ========================== */}

      <header className="agomoni-header">

        <div className="brand">

          <span className="om-symbol">
            ॐ
          </span>

          <span>
            AGOMONI
          </span>

        </div>


        <div className="header-actions">

          <button
            className="sound-button"
            onClick={
              handleSoundToggle
            }
            title={
              isMuted
                ? "Unmute"
                : "Play / Mute"
            }
          >

            {isMuted ? (
              <VolumeX size={20} />
            ) : (
              <Volume2 size={20} />
            )}

          </button>


          <button
            className="share-button"
            onClick={
              handleShare
            }
            title="Share Agomoni"
          >

            <Share2 size={18} />

          </button>

        </div>

      </header>


      {/* =========================
          YOUTUBE PLAYER
      ========================== */}

      <div className="youtube-player-wrapper">

        <YouTubePlayer
          onPlayerReady={
            handlePlayerReady
          }
          onStateChange={
            handleStateChange
          }
        />

      </div>


      {/* =========================
          MUSIC PLAYER
      ========================== */}

      {player && (

        <MusicPlayer
          player={player}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          volume={volume}
          isShuffled={isShuffled}
          isLooping={isLooping}
          onPlayPause={
            handlePlayPause
          }
          onPrevious={
            handlePrevious
          }
          onNext={
            handleNext
          }
          onShuffle={
            handleShuffle
          }
          onRepeat={
            handleRepeat
          }
          onVolumeChange={
            handleVolumeChange
          }
          onSeek={
            handleSeek
          }
        />

      )}

    </main>

  );
}

export default App;