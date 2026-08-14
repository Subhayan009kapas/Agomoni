import { useEffect, useRef } from "react";

const PLAYLIST_ID = "PLALfqR6xeYFk";

function YouTubePlayer({
  onPlayerReady,
  onStateChange,
  onPlayerCreated,
}) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (
        cancelled ||
        !containerRef.current ||
        !window.YT ||
        !window.YT.Player
      ) {
        return;
      }

      if (playerRef.current) {
        return;
      }

      playerRef.current = new window.YT.Player(
        containerRef.current,
        {
          width: "320",
          height: "180",

          playerVars: {
            playsinline: 1,
            controls: 1,
            rel: 0,
            fs: 1,
          },

          events: {
            onReady: (event) => {
              const player = event.target;

              playerRef.current = player;

              // Load our YouTube playlist.
              player.cuePlaylist({
                listType: "playlist",
                list: PLAYLIST_ID,
                index: 0,
              });

              if (onPlayerReady) {
                onPlayerReady(player);
              }
            },

            onStateChange: (event) => {
              if (onStateChange) {
                onStateChange(event);
              }
            },

            onAutoplayBlocked: () => {
              console.log(
                "YouTube autoplay was blocked by the browser."
              );
            },
          },
        }
      );

      if (onPlayerCreated) {
        onPlayerCreated(playerRef.current);
      }
    };

    // API already loaded
    if (window.YT && window.YT.Player) {
      createPlayer();
      return () => {
        cancelled = true;
      };
    }

    // Avoid loading the API script more than once
    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    if (!existingScript) {
      window.onYouTubeIframeAPIReady = createPlayer;

      const script = document.createElement("script");

      script.src =
        "https://www.youtube.com/iframe_api";

      script.async = true;

      document.body.appendChild(script);
    } else {
      const previousReady =
        window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        if (previousReady) {
          previousReady();
        }

        createPlayer();
      };
    }

    return () => {
      cancelled = true;

      if (window.onYouTubeIframeAPIReady === createPlayer) {
        window.onYouTubeIframeAPIReady = null;
      }
    };
  }, [onPlayerReady, onStateChange, onPlayerCreated]);

  return (
    <div
      className="youtube-player-container"
      ref={containerRef}
    />
  );
}

export default YouTubePlayer;