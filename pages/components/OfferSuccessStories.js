import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const videos = ["v1", "v6", "v5", "v3", "v4"];

export default function OfferSuccessStories({ children }) {
  const slider = useRef(null);
  const [active, setActive] = useState(0);

  return (
    <section className="offer-stories" aria-labelledby="offer-stories-heading">
      <div className="offer-stories__inner">
        <div className="offer-stories__heading">
          <div>
            <span className="offer-stories__eyebrow">AUTHOR SPOTLIGHT</span>
            <h2 id="offer-stories-heading">Our Success <span>Stories</span></h2>
          </div>
          <p>Explore the stories of authors we've supported on their self-publishing journey. Hear their experiences, in their own words.</p>
          {children}
        </div>
        <div className="offer-stories__carousel">
          <Swiper
            modules={[A11y, Autoplay, Pagination]}
            onSwiper={(swiper) => { slider.current = swiper; }}
            onSlideChange={(swiper) => {
              setActive(swiper.realIndex);
              swiper.el.querySelectorAll("video").forEach((video) => video.pause());
            }}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 1, spaceBetween: 16 } }}
            spaceBetween={20}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            speed={650}
            pagination={{ clickable: true }}
            loop
            className="offer-stories__slider"
          >
            {videos.map((video, index) => (
              <SwiperSlide key={video}>
                <article className="offer-stories__card">
                  <div className="offer-stories__video">
                    <video controls playsInline preload="metadata" aria-label={`Author success story ${index + 1}`}
                      onPlay={() => slider.current?.autoplay.stop()}
                      onPause={() => slider.current?.autoplay.start()}
                      onEnded={() => slider.current?.autoplay.start()}
                    >
                      <source src={`/images/${video}.mp4#t=0.1`} type="video/mp4" />
                    </video>
                  </div>

                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="offer-stories__navigation">
            <span className="offer-stories__counter"><strong>{String(active + 1).padStart(2, "0")}</strong> / {String(videos.length).padStart(2, "0")}</span>
            <div className="offer-stories__arrows">
              <button type="button" aria-label="Previous author story" onClick={() => slider.current?.slidePrev()}><ArrowLeft size={19} /></button>
              <button type="button" aria-label="Next author story" onClick={() => slider.current?.slideNext()}><ArrowRight size={19} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
