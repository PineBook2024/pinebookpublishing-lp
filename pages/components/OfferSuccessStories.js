
"use client";

import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const videos = [
  {
    id: 27,
    src: "https://www.youtube.com/embed/Gbrq3D1BhZU?si=X1mjDveXtD2O9YXI",
    type: "youtube",
    BookTitle: "SAMI C. SAMSON",
    Consultant: "Jake Calloway",
    ProjectManager: "Rex Brown",
    clientname: "Terri J’ O Black",
  },
  {
    id: 28,
    src: "https://www.youtube.com/embed/K77H8XpFhto?si=FgnhHSJai3xkHKlH",
    type: "youtube",
    BookTitle: "My 2 Cents",
    Consultant: "Ryan Peters",
    ProjectManager: "Rex Brown",
    clientname: "Rod Lowe",
  },
  {
    id: 1,
    src: "https://www.youtube.com/embed/vxy-UEV8kSc?si=z_gX5wta9BbmgQYG",
    type: "youtube",
    BookTitle: "The Heroes Are Dead: Crimson Spear",
    Consultant: "Jenson Walker",
    ProjectManager: "Ryan Peters",
    clientname: "Jared Chontow",
  },
  {
    id: 2,
    src: "https://www.youtube.com/embed/OUBcuBH6hc4?si=Gzn4wU2nUZhnXJfp",
    type: "youtube",
    BookTitle: "Life Lessons",
    Consultant: "Jenson Walker",
    ProjectManager: "Rex Brown",
    clientname: "Joanne Miller",
  },
  {
    id: 3,
    src: "https://www.youtube.com/embed/xUTyiqPY6Oo",
    type: "youtube",
    BookTitle: "Love And Laughter",
    Consultant: "Damon Peters",
    ProjectManager: "Amara Johnson & Ryan Peters",
    clientname: "Lesvi Ferrel",
  },
  {
    id: 4,
    src: "https://www.youtube.com/embed/QMirTma0Wf4",
    type: "youtube",
    BookTitle: "Rising 2 B’Come",
    Consultant: "Damon Peters",
    ProjectManager: "Amara Johnson & Melissa",
    clientname: "Stacey L. Joiner",
  },
  {
    id: 5,
    src: "https://www.youtube.com/embed/Tv3_r0EMVH4",
    type: "youtube",
    BookTitle: "Stewart, BC History",
    Consultant: "Damon Peters",
    ProjectManager: "Amara Johnson & Ryan Peters",
    clientname: "Robert A. Eckess",
  },
  {
    id: 6,
    src: "https://www.youtube.com/embed/fX2J8iMy4z4",
    type: "youtube",
    BookTitle: "Free Yourself From Pain",
    Consultant: "Damon Peters",
    ProjectManager: "Ryan Peters",
    clientname: "Lesvi Ferrel",
  },
  {
    id: 7,
    src: "https://www.youtube.com/embed/gWW43Tfa8gA",
    type: "youtube",
    BookTitle: "The 2023 Elections in Nigeria: Actors, Intrigues, and Winners",
    Consultant: "Damon Peters",
    ProjectManager: "Lia Sinclair & Ryan Peters",
    clientname: "Edward Agbai",
  },
  {
    id: 8,
    src: "https://www.youtube.com/embed/6T96-bq6_g8",
    type: "youtube",
    BookTitle: "Thorns are More Deadly",
    Consultant: "Steve Hayes",
    ProjectManager: "Lia Sinclair & Ryan Peters",
    clientname: "Katie Loftis",
  },
  {
    id: 9,
    src: "https://www.youtube.com/embed/pPa-W6unmv0",
    type: "youtube",
    BookTitle: "Who will Love me?",
    Consultant: "Damon Peters",
    ProjectManager: "Amara Johnson & Ryan Peters",
    clientname: "John B. Micheal",
  },
  {
    id: 10,
    src: "https://www.youtube.com/embed/7X_BkleuUsA",
    type: "youtube",
    BookTitle: "I am a BOY | i am a GIRL",
    Consultant: "Damon Peters",
    ProjectManager: "Ryan Peters",
    clientname: "Pamela Harry",
  },
  {
    id: 11,
    src: "https://www.youtube.com/embed/mGLHZO-DjRg",
    type: "youtube",
    BookTitle: "The Well of Hopes: Bloodlines",
    Consultant: "Damon Peters",
    ProjectManager: "Lia Sinclair & Ryan Peters",
    clientname: "Angel Raices",
  },
  {
    id: 12,
    src: "https://www.youtube.com/embed/P91rheXIDzk",
    type: "youtube",
    BookTitle: "Fate: The Alpha King and His Unexpected Mate",
    Consultant: "Damon Peters",
    ProjectManager: "Samantha Lewis & Ryan Peters",
    clientname: "Ashlee Griffin",
  },
  {
    id: 13,
    src: "https://www.youtube.com/embed/IsRZv2mR4u0",
    type: "youtube",
    BookTitle: "Vetting the Book of Enoch",
    Consultant: "Damon Peters",
    ProjectManager: "Lia Sinclair",
    clientname: "Christopher Allen",
  },
  {
    id: 14,
    src: "https://www.youtube.com/embed/Jwr-u5HQ9Fg?si=PEZvbrKNR1Y0xUH4",
    type: "youtube",
    BookTitle: "There’s no middle ground, You will either RUN TO or RUN FROM this book",
    Consultant: "Damon Peters",
    ProjectManager: "Lia Sinclair",
    clientname: "John Bowman",
  },
  {
    id: 15,
    src: "https://www.youtube.com/embed/p3dCJ_KdqHk?si=il3lcE_7bLVJDGmp",
    type: "youtube",
    BookTitle: "Ellas’s Songs",
    Consultant: "Damon Peters",
    ProjectManager: "Amara Johnson & Lia Sinclair",
    clientname: "David Van Fleet",
  },
  {
    id: 16,
    src: "https://www.youtube.com/embed/VsO2MhLTZPk",
    type: "youtube",
    BookTitle: "Go Ask Sabrina",
    Consultant: "Damon Peters",
    ProjectManager: "Lia Sinclair",
    clientname: "Sabrina Biamby",
  },
  {
    id: 17,
    src: "https://www.youtube-nocookie.com/embed/_a6emmDhe7c?si=X8tc5K20NopJcxLV",
    type: "youtube",
    BookTitle: "The Other Side (Part 1 & Part 2)",
    Consultant: "Steve Hayes",
    ProjectManager: "Lia Sinclair",
    clientname: "Unique Moore",
  },
  {
    id: 18,
    src: "https://www.youtube-nocookie.com/embed/Sae1noZeLvg",
    type: "youtube",
    BookTitle: "Orthomolecular biohacking: From Pauling to Panfili",
    Consultant: "Steve Hayes",
    ProjectManager: "Lia Sinclair",
    clientname: "Adolfo Professor Pamphili",
  },
  {
    id: 19,
    src: "https://www.youtube-nocookie.com/embed/FJgKVI-sAIo",
    type: "youtube",
    BookTitle: "Shin Misaki: Future Dark Ages of World War IV",
    Consultant: "Steve Hayes",
    ProjectManager: "Rex Brown",
    clientname: "Theodore A Anderson",
  },
  {
    id: 20,
    src: "https://www.youtube-nocookie.com/embed/S0F5k_mP9no",
    type: "youtube",
    BookTitle: "The Tale Of A Phantom Trail",
    Consultant: "Steve Hayes",
    ProjectManager: "Rex Brown",
    clientname: "Phyllis McGillivary",
  },
  {
    id: 21,
    src: "https://www.youtube-nocookie.com/embed/_muLcViAkZI",
    type: "youtube",
    BookTitle: "Forbidden: The Definitive Edition",
    Consultant: "Jenson Walker",
    ProjectManager: "Rex Brown",
    clientname: "Tanna Marie Angers",
  },
  {
    id: 22,
    src: "https://www.youtube-nocookie.com/embed/fKner3oan7Q",
    type: "youtube",
    BookTitle: "From Where Lions Speak",
    Consultant: "Steve Hayes",
    ProjectManager: "Rex Brown",
    clientname: "Douglas P Andonian",
  },
  {
    id: 23,
    src: "https://www.youtube-nocookie.com/embed/77grNmvBBXU",
    type: "youtube",
    BookTitle: "Hebrew And Greek Insights Eight Biblical Words Explained",
    Consultant: "Steve Hayes",
    ProjectManager: "Rex Brown",
    clientname: "Lezlie Ann Watson",
  },
  {
    id: 24,
    src: "https://www.youtube.com/embed/jBQ1vIbK2zQ?si=DdvEu-V0Q_rG_FgS",
    type: "youtube",
    BookTitle: "Das Trevas Para Luz",
    Consultant: "Steve Hayes",
    ProjectManager: "Lia Sinclair",
    clientname: "Miguel De Oliveira",
  },
  {
    id: 25,
    src: "https://www.youtube.com/embed/DEzkPXPfYRk?si=V7HdYP-l7XBwq6Yl",
    type: "youtube",
    BookTitle: "Remembering Dad: The First Year",
    Consultant: "Steve Hayes",
    ProjectManager: "Rex Brown",
    clientname: "Adrea M. Witherspoon",
  },
  {
    id: 26,
    src: "https://www.youtube.com/embed/rOtE_fGt1p0?si=2-ahTZuT2qyJLthO",
    type: "youtube",
    BookTitle: "Sufficiency of God’s Promises: A Biblical Study Journal",
    Consultant: "Steve Hayes",
    ProjectManager: "Emily Jones",
    clientname: "Vernell T. Walton",
  },
];

let youtubeApiPromise;

function loadYouTubeAPI() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        resolve(window.YT);
        previousCallback?.();
      };

      if (!document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      )) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = reject;
        document.head.appendChild(script);
      }
    }).catch((error) => {
      youtubeApiPromise = null;
      throw error;
    });
  }

  return youtubeApiPromise;
}

function YouTubeVideo({ video, slider }) {
  const container = useRef(null);

  useEffect(() => {
    let player;
    let cancelled = false;

    loadYouTubeAPI()
      .then((YT) => {
        if (cancelled || !container.current) return;

        const url = new URL(video.src);

        url.searchParams.set("enablejsapi", "1");
        url.searchParams.set("playsinline", "1");
        url.searchParams.set("rel", "0");
        url.searchParams.set("origin", window.location.origin);

        const iframe = document.createElement("iframe");

        iframe.src = url.toString();
        iframe.title = `${video.clientname} - ${video.BookTitle}`;
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        container.current.replaceChildren(iframe);

        player = new YT.Player(iframe, {
          events: {
            onStateChange: (event) => {
              const swiper = slider.current;

              if (!swiper || swiper.destroyed) return;

              if (
                event.data === YT.PlayerState.PLAYING ||
                event.data === YT.PlayerState.BUFFERING
              ) {
                swiper.autoplay.stop();
              }

              if (
                event.data === YT.PlayerState.PAUSED ||
                event.data === YT.PlayerState.ENDED
              ) {
                swiper.autoplay.start();
              }
            },
          },
        });
      })
      .catch(console.error);

    return () => {
      cancelled = true;
      player?.destroy();
      container.current?.replaceChildren();
    };
  }, [video, slider]);

  return <div ref={container} className="offer-stories__youtube" />;
}

export default function OfferSuccessStories({ children }) {
  const slider = useRef(null);
  const [active, setActive] = useState(0);

  return (
    <section
      className="offer-stories"
      aria-labelledby="offer-stories-heading"
    >
      <div className="offer-stories__inner">
        <div className="offer-stories__heading">
          <div>
            <span className="offer-stories__eyebrow">
              AUTHOR SPOTLIGHT
            </span>

            <h2 id="offer-stories-heading">
              Our Success <span>Stories</span>
            </h2>
          </div>

          <p>
            Explore the stories of authors we've supported on
            their self-publishing journey. Hear their experiences,
            in their own words.
          </p>

          {children}
        </div>

        <div className="offer-stories__carousel">
          <Swiper
            modules={[A11y, Autoplay, Pagination]}
            onSwiper={(swiper) => {
              slider.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActive(swiper.realIndex);
              swiper.autoplay.start();
            }}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
            }}
            spaceBetween={20}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={650}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            loop
            className="offer-stories__slider"
          >
            {videos.map((video, index) => (
              <SwiperSlide key={video.id}>
                <article className="offer-stories__card">
                  <div className="offer-stories__video">
                    {active === index ? (
                      <YouTubeVideo
                        video={video}
                        slider={slider}
                      />
                    ) : (
                      <img
                        className="offer-stories__thumbnail"
                        src={`https://i.ytimg.com/vi/${new URL(
                          video.src
                        ).pathname.split("/").pop()}/hqdefault.jpg`}
                        alt={`${video.clientname} - ${video.BookTitle}`}
                        loading="lazy"
                      />
                    )}
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="offer-stories__navigation">
            <span className="offer-stories__counter">
              <strong>
                {String(active + 1).padStart(2, "0")}
              </strong>
              {" / "}
              {String(videos.length).padStart(2, "0")}
            </span>

            <div className="offer-stories__arrows">
              <button
                type="button"
                aria-label="Previous author story"
                onClick={() => slider.current?.slidePrev()}
              >
                <ArrowLeft size={19} />
              </button>

              <button
                type="button"
                aria-label="Next author story"
                onClick={() => slider.current?.slideNext()}
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
