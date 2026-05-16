import { useEffect, useRef, useState } from "react";

// FBjBHLxYFfp8QLpRIKtR4xWphectlsYsmut6QvBxOYyMbVrc956nx4tp;

export default function OpenWhenSadWebsite() {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // SONG START TIME (3 seconds)
  const SONG_START_TIME = 3;

  const slides = [
    {
      title: "Open when sad 🌧️",
      image: import.meta.env.VITE_SAD_IMAGE,
      music: import.meta.env.VITE_SAD_MUSIC,
      waText: import.meta.env.VITE_SAD_WA,
      hugText: import.meta.env.VITE_SAD_HUG,
    },

    {
      title: "Open when angry 🔥",
      image: import.meta.env.VITE_ANGRY_IMAGE,
      music: import.meta.env.VITE_ANGRY_MUSIC,
      waText: import.meta.env.VITE_ANGRY_WA,
      hugText: import.meta.env.VITE_ANGRY_HUG,
    },

    {
      title: "Open when tired 🌙",
      image: import.meta.env.VITE_TIRED_IMAGE,
      music: import.meta.env.VITE_TIRED_MUSIC,
      waText: import.meta.env.VITE_TIRED_WA,
      hugText: import.meta.env.VITE_TIRED_HUG,
    },

    {
      title: "Open when you miss me 💖",
      image: import.meta.env.VITE_MISS_IMAGE,
      music: import.meta.env.VITE_MISS_MUSIC,
      waText: import.meta.env.VITE_MISS_WA,
      hugText: import.meta.env.VITE_MISS_HUG,
    },
  ];

  const [current, setCurrent] = useState(-1);
  const [showPopup, setShowPopup] = useState(false);
  const [popupText, setPopupText] = useState("");
  const [fade, setFade] = useState(false);

  const audioRef = useRef(null);
  const landingAudioRef = useRef(null);

  // LANDING PAGE AUDIO
  useEffect(() => {
    const playLandingMusic = async () => {
      try {
        if (current === -1 && landingAudioRef.current) {
          const audio = landingAudioRef.current;

          audio.volume = 0.3;

          // START FROM 3 SEC
          audio.currentTime = SONG_START_TIME;

          await audio.play();
        }
      } catch (err) {
        console.log("Landing autoplay blocked");
      }
    };

    playLandingMusic();

    document.addEventListener("click", playLandingMusic, {
      once: true,
    });

    return () => {
      document.removeEventListener("click", playLandingMusic);
    };
  }, [current]);

  // MAIN CARD AUDIO
  useEffect(() => {
    const playMainMusic = async () => {
      try {
        if (audioRef.current && current >= 0) {
          const audio = audioRef.current;

          audio.volume = 0.3;

          // START FROM 3 SEC
          audio.currentTime = SONG_START_TIME;

          await audio.play();
        }
      } catch (err) {
        console.log("Main autoplay blocked");
      }
    };

    playMainMusic();
  }, [current]);

  const openWhatsApp = (text) => {
    const encoded = encodeURIComponent(text);

    window.open(
      `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encoded}`,
      "_blank",
    );
  };

  const nextSlide = () => {
    if (current < slides.length - 1) {
      setFade(true);

      setTimeout(() => {
        setCurrent(current + 1);
        setFade(false);
      }, 250);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      setFade(true);

      setTimeout(() => {
        setCurrent(current - 1);
        setFade(false);
      }, 250);
    }
  };

  const handleHug = () => {
    setPopupText(slides[current].hugText);

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 6900);
  };

  return (
    <div className="w-full min-h-screen bg-black text-white flex items-center justify-center p-3 md:p-6 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[linear-gradient(-45deg,#000000,#1a1a1a,#2a2a2a,#101010)] bg-[length:400%_400%] animate-[gradient_12s_ease_infinite]" />

      {/* Popup */}
      {showPopup && (
        <div className="absolute top-5 z-50 px-5 py-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-2xl text-sm md:text-base animate-[fadeIn_0.3s_ease]">
          {popupText}
        </div>
      )}

      {/* LANDING PAGE */}
      {current === -1 ? (
        <div className="p-2 relative z-20 w-full max-w-5xl bg-transparent border border-white/20 backdrop-blur-2xl rounded-[30px] overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row">
            {/* LEFT IMAGE */}
            <div className="md:w-1/2 bg-transparent">
              <img
                src={import.meta.env.VITE_LANDING_IMAGE}
                alt="welcome"
                className="w-full h-[260px] sm:h-[320px] md:h-[520px] object-contain"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="md:w-1/2 p-4 md:p-7 flex flex-col justify-center">
              {/* LANDING AUDIO */}
              <audio
                ref={landingAudioRef}
                autoPlay
                loop
                playsInline
                controls
                className="w-full mb-5 bg-transparent"
                src={import.meta.env.VITE_LANDING_MUSIC}
                onLoadedMetadata={() => {
                  if (landingAudioRef.current) {
                    landingAudioRef.current.currentTime = SONG_START_TIME;
                  }
                }}
              />

              <h1 className="text-3xl md:text-5xl font-bold text-center mb-4">
                Hey Idiot ❤️
              </h1>

              <p className="text-sm md:text-lg text-white/90  text-center leading-relaxed mb-6  border border-blue-950 p-3 rounded-lg hover:bg-blue-800/20 transition duration-300">     
                Here's a little something to cheer you up whenever you're feeling down. Just remember, no matter how tough things get, I'm always here for you. You're stronger than you think, and this too shall pass. Love you!
              </p>

              <button
                onClick={() => {
                  setFade(true);

                  // STOP LANDING MUSIC
                  if (landingAudioRef.current) {
                    landingAudioRef.current.pause();
                  }

                  setTimeout(() => {
                    setCurrent(0);
                    setFade(false);
                  }, 400);
                }}
                className="w-full py-3 rounded-2xl bg-pink-500 hover:bg-pink-400 text-black font-bold transition duration-300 hover:scale-[1.02]"
              >
                Continue 💌
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* MAIN CARD */
        <div
          className={`relative z-10 w-full max-w-5xl bg-white/10 border border-white/20 backdrop-blur-2xl rounded-[30px] overflow-hidden shadow-2xl transition-all duration-500 hover:bg-blue-800/10 ${
            fade ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          <div className="flex flex-col md:flex-row">
            {/* LEFT IMAGE */}
            <div className="md:w-1/2 bg-transparent">
              <img
                src={slides[current].image}
                alt="memory"
                className="w-full h-[260px] sm:h-[320px] md:h-[520px] object-contain"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="md:w-1/2 p-4 md:p-7 flex flex-col justify-center">
              {/* MAIN AUDIO */}
              <audio
                key={slides[current].music}
                ref={audioRef}
                autoPlay
                loop
                playsInline
                controls
                className="w-full mb-5 bg-transparent"
                src={slides[current].music}
                onLoadedMetadata={() => {
                  if (audioRef.current) {
                    audioRef.current.currentTime = SONG_START_TIME;
                  }
                }}
              />

              {/* TITLE */}
              <h1 className="text-3xl md:text-5xl font-bold text-center mb-4">
                {slides[current].title}
              </h1>

              {/* BUTTONS */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => openWhatsApp(slides[current].waText)}
                  className="w-full py-3 rounded-2xl bg-green-500 hover:bg-blue-400/30 text-black font-bold transition duration-300 hover:scale-[1.02] hover:text-white"
                >
                  Talk to me
                </button>

                <button
                  onClick={handleHug}
                  className="w-full py-3 rounded-2xl bg-white/20 hover:bg-gray-500/30 border border-white/20 text-white font-semibold transition duration-900 hover:scale-[1.02]"
                >
                  Hug Me 🫂
                </button>
              </div>

              {/* NAVIGATION */}
              <div className="flex gap-3 mt-5">
                <button
                  onClick={prevSlide}
                  disabled={current === 0}
                  className="flex-1 py-3 rounded-2xl bg-blue-800/50 hover:bg-red-500/50 disabled:opacity-30 transition"
                >
                  ← Prev
                </button>

                <button
                  onClick={nextSlide}
                  disabled={current === slides.length - 1}
                  className="flex-1 py-3 rounded-2xl bg-pink-500 hover:bg-green-500/90 text-black font-bold disabled:opacity-30 transition"
                >
                  Next →
                </button>
              </div>

              {/* DOTS */}
              <div className="mt-5 flex justify-center gap-2">
                {slides.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      current === index ? "w-8 bg-pink-500" : "w-2 bg-red-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes gradient {
            0% {
              background-position: 0% 25%;
            }

            30% {
              background-position: 26% 50%;
            }

            50% {
              background-position: 100% 50%;
            }

            100% {
              background-position: 50% -100%;
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
