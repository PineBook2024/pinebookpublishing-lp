import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Autoplay } from "swiper/modules";
import styles from "../styles/HomeVideoTestimonials.module.css";
import "swiper/css";

export default function HomeVideoTestimonials({ videos = [] }) {
 const slider = useRef(null);
 const [activeIndex, setActiveIndex] = useState(0);
 const [playing, setPlaying] = useState(true);
 const active = videos[activeIndex % videos.length];
 if (!active) return null;
 const getVideoId = video => new URL(video.src).pathname.split('/embed/')[1].split('?')[0];
 const selectVideo = index => slider.current?.slideToLoop(index);
 return <section className={styles.section} aria-labelledby="video-testimonial-title">
  <div className={styles.inner}>
   <h3 id="video-testimonial-title" className="home-section-title">VIDEOS TESTIMONIALS</h3>
   <div className={styles.stage}>
    <button type="button" className={styles.arrow} aria-label="Previous video testimonial" onClick={() => slider.current?.slidePrev()}><ArrowLeft size={21}/></button>

      <Swiper modules={[A11y, Keyboard, Autoplay]} keyboard={{enabled:true,onlyInViewport:true}} slidesPerView="auto" centeredSlides loop speed={750}
       autoplay={{delay:10000,disableOnInteraction:false,pauseOnMouseEnter:false,waitForTransition:true}} spaceBetween={26}
       onSwiper={instance => {slider.current = instance; setActiveIndex(instance.realIndex); setPlaying(true);}}
       onSlideChange={instance => {setActiveIndex(instance.realIndex); setPlaying(true);}}
       onSlideChangeTransitionEnd={() => setPlaying(true)} className={styles.slider}>
       {[...videos, ...videos].map((video,index) => <SwiperSlide key={video.id + "-" + index}>
        {activeIndex === index && playing ? <iframe
         title={video.clientname + ' video testimonial'}
         src={'https://www.youtube.com/embed/' + getVideoId(video) + '?autoplay=1&mute=1&playsinline=1&rel=0'}
         allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className={styles.player}/>
        : <button type="button" className={styles.poster} onClick={() => { if (activeIndex === index) setPlaying(true); else slider.current?.slideToLoop(index); }} aria-label={'Play ' + video.clientname + ' video testimonial'}>
          <img src={'https://img.youtube.com/vi/' + getVideoId(video) + '/hqdefault.jpg'} alt={video.clientname} loading="lazy"/>
          <span className={styles.play}><Play size={25} fill="currentColor"/></span>
         </button>}
       </SwiperSlide>)}
      </Swiper>
      <div className={styles.phone} aria-hidden="true"><span className={styles.sideButton}/><span className={styles.cameraControl}/><span className={styles.volumeButtons}/><span className={styles.notch}><span className={styles.camera}/></span><span className={styles.homeBar}/></div>
    <button type="button" className={styles.arrow} aria-label="Next video testimonial" onClick={() => slider.current?.slideNext()}><ArrowRight size={21}/></button>
   </div>
   <div className={styles.thumbnails} aria-label="Choose video testimonial">
    {videos.map((video,index) => <button key={video.id} type="button" onClick={() => selectVideo(index)} aria-label={'Show ' + video.clientname + ' testimonial'} aria-pressed={index===activeIndex % videos.length}>
     <img src={'https://img.youtube.com/vi/' + getVideoId(video) + '/default.jpg'} alt="" loading="lazy"/>
    </button>)}
   </div>
   <div className={styles.details}>
    <h2>{active.clientname}</h2>
    <div className={styles.metadata}>
     <p><span>Book Title:</span> {active.BookTitle}</p>
     <p><span>Consultant:</span> {active.Consultant}</p>
     <p><span>Project Manager:</span> {active.ProjectManager}</p>
    </div>
   </div>
   <div className={styles.more}><Link href="/testimonials" className="brand-about-btn">VIEW MORE TESTIMONIALS</Link></div>
  </div>
 </section>;
}
