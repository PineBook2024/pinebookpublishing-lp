import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocation } from "@fortawesome/free-solid-svg-icons";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import "swiper/css";
export default function HomeTestimonials() {
 const slider=useRef(null);
 return <section className="home-reviews-premium"><div className="home-testimonial-inner">
 <div className="home-testimonial-heading"><h2>TESTIMONIALS</h2><div className="home-testimonial-controls">
 <button type="button" aria-label="Previous reviews" onClick={()=>slider.current?.slidePrev()}><ArrowLeft size={19}/></button>
 <button type="button" aria-label="Next reviews" onClick={()=>slider.current?.slideNext()}><ArrowRight size={19}/></button></div></div>
 <Swiper modules={[Autoplay,A11y]} onSwiper={s=>{slider.current=s;}} loop speed={600} autoplay={{delay:6500,disableOnInteraction:false,pauseOnMouseEnter:true}} breakpoints={{0:{slidesPerView:1.08,spaceBetween:16},640:{slidesPerView:2,spaceBetween:20},1100:{slidesPerView:3,spaceBetween:24}}} className="home-review-slider">
                    <SwiperSlide>
                        <div className="brand-testimonials-card relative aos-init aos-animate">
                            <Link href={"https://www.trustpilot.com/reviews/670ebb76b0812c1bb50e9102"} target="_blank" rel="noopener noreferrer">
                                <div className="flex justify-between items-center mb-5">
                                    <Image src={"/brand-img/stars.png"} width={140} height={100}></Image>
                                    <div className="flex items-center relative left-2">
                                        <FontAwesomeIcon icon={faLocation} color="#fff" className="me-2" width={20} />
                                        <span className="text-white">US</span>
                                    </div>
                                </div>
                                <h2 className="font-poppins text-xl font-bold pt-3">Aside from issues on what I wanted…</h2>
                                <p className="mb-5 pt-2">Aside from issues on what I wanted regarding cover art and stuff regarding my first PM, I’ve been enjoying working with Pine Book. Thanks to my new PM Amara I’m feeling more confident about my book once it’s done as like with any soon to be publisher/author they’ll wonder if their work will do well and make many want to read it. Whatever happens I’m confident that things will go well especially with my continued partnership with Pine Book.</p>
                                <span className="absolute bottom-0 mb-2">EvanF, Oct 16, 2024</span>
                            </Link>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="brand-testimonials-card relative aos-animate">
                            <Link href={"https://www.trustpilot.com/reviews/670ec0c34bd9530b421c7a35"} target="_blank" rel="noopener noreferrer">
                                <div className="flex justify-between items-center mb-5">
                                    <Image src={"/brand-img/stars.png"} width={140} height={100}></Image>
                                    <div className="flex items-center relative left-2">
                                        <FontAwesomeIcon icon={faLocation} color="#fff" className="me-2" width={20} />
                                        <span className="text-white">US</span>
                                    </div>
                                </div>
                                <h2 className="font-poppins text-xl font-bold pt-3">I came to Pine Book Writing to…</h2>
                                <p className="mb-5 pt-2">I came to Pine Book Writing to re-launch my books. My project manager was Lia and she helped me so much with the editing process which, is by far the hardest thing to do. She then helped me with my covers and I know it wasn’t easy but, Lia knew I had a vision and she helped me recreate it! Thank you to everyone that assisted on this project!!!</p>
                                <span className="absolute bottom-0 mb-2">Unique Spencer, Oct 16, 2024</span>
                            </Link>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="brand-testimonials-card relative aos-animate">
                            <Link href={"https://www.trustpilot.com/reviews/66d8f839c119e14570f3cc3a"} target="_blank" rel="noopener noreferrer">
                                <div className="flex justify-between items-center mb-5">
                                    <Image src={"/brand-img/stars.png"} width={140} height={100}></Image>
                                    <div className="flex items-center relative left-2">
                                        <FontAwesomeIcon icon={faLocation} color="#fff" className="me-2" width={20} />
                                        <span className="text-white">US</span>
                                    </div>
                                </div>
                                <h2 className="font-poppins text-xl font-bold pt-3">Highly recommended</h2>
                                <p className="mb-5 pt-2">After two disappointing experiences with other publishers, I finally found Pine Book Writing, and it was a game-changer. Their professionalism was outstanding, and working with them was a pleasure. Steve, Ryan, and Fiona were exceptional, guiding me through every step of the project with expertise and care. I highly recommend Pine Book Writing for anyone seeking a top-notch publishing experience.</p>
                                <span className="absolute bottom-0 mb-2">Mary Gunn, Sep 5, 2024</span>
                            </Link>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="brand-testimonials-card relative aos-animate">
                            <Link href={"https://www.trustpilot.com/users/64ed33d046ee6200126f1c6c"} target="_blank" rel="noopener noreferrer">
                                <div className="flex justify-between items-center mb-5">
                                    <Image src={"/brand-img/stars.png"} width={140} height={100}></Image>
                                    <div className="flex items-center relative left-2">
                                        <FontAwesomeIcon icon={faLocation} color="#fff" className="me-2" width={20} />
                                        <span className="text-white">US</span>
                                    </div>
                                </div>
                                <h2 className="font-poppins text-xl font-bold pt-3">Top notch from beginning to end</h2>
                                <p className="mb-5 pt-2">Top notch from beginning to end. Finally found a publishing company who does what they promise. Lia and the group at Pine book is the real deal. I'm not easy to work with, because I expect to get what I pay for. Let me tell you I got everything and more. They delivered my book when they said they would and followed up even after the release to make sure I was still happy with everything. They made this more enjoyable by keeping me in the loop the whole time. Also they weren’t pushy, they did it the way I asked. Will definitely turn to them for my second book. If you want a fair price and the best service look no further. Thank you Pine book.</p>
                                <span className="absolute bottom-0 mb-2">BigKid Gamez, Sep 13, 2024</span>
                            </Link>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="brand-testimonials-card relative aos-animate">
                            <Link href={"https://www.trustpilot.com/reviews/6659123899d40666a7b06b45"} target="_blank" rel="noopener noreferrer">
                                <div className="flex justify-between items-center mb-5">
                                    <Image src={"/brand-img/stars.png"} width={140} height={100}></Image>
                                    <div className="flex items-center relative left-2">
                                        <FontAwesomeIcon icon={faLocation} color="#fff" className="me-2" width={20} />
                                        <span className="text-white">US</span>
                                    </div>
                                </div>
                                <h2 className="font-poppins text-xl font-bold pt-3">This is John Bowman</h2>
                                <p className="mb-5 pt-2">This is John Bowman. I would just love to give a shout out to Pine Book Writing, my experience with them has really been beyond words. From.Lia Sinclair, Damon Peters for taking me on. I am a Christian and it has been an answer to my prayers after 4 1/2 years looking for an honest publisher thank you all so much.</p>
                                <span className="absolute bottom-0 mb-2">John Bowman, May 30, 2024</span>
                            </Link>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="brand-testimonials-card relative aos-animate">
                            <Link href={"https://www.trustpilot.com/reviews/669d127512bc98c19572c5d1"} target="_blank" rel="noopener noreferrer">
                                <div className="flex justify-between items-center mb-5">
                                    <Image src={"/brand-img/stars.png"} width={140} height={100}></Image>
                                    <div className="flex items-center relative left-2">
                                        <FontAwesomeIcon icon={faLocation} color="#fff" className="me-2" width={20} />
                                        <span className="text-white">CA</span>
                                    </div>
                                </div>
                                <h2 className="font-poppins text-xl font-bold pt-3">
                                    results for value.</h2>
                                <p className="mb-5 pt-2">I had a great experience because as a first-time author I didn't really know the process. They helped walk me through the process step by step. Whenever I needed to talk with them, they made time for me. We had a big project, and they helped me finish it. My time spent with Pine Book Publishing produced results. They helped me finish my project and for that I am very thankful.</p>
                                <span className="absolute bottom-0 mb-2">kyle climer, Jul 21, 2024</span>
                            </Link>
                        </div>
                    </SwiperSlide>
                    

 </Swiper>
 <p className="home-review-rating">Rated 4.5 / 5 Based on 21 Reviews. Showing our latest reviews.</p>
 </div></section>;
}
