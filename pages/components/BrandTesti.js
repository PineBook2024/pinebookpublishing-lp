import React from 'react'
import Link from 'next/link';
import videoClient from '../../lib/authorTestimonials';

// Object

const BrandTesti = () => {
    return (
        <div>
            <section className='sec-test max-w-screen-xl mx-auto py-20'>
                <div className="container mx-auto text-center m1-h mb-10">
                    <h3 className="mb-4 text-white text-2xl md:text-4xl font-poppins  font-bold">
                        Our Success Stories
                    </h3>
                    <p className="text-black">
                        Explore our Success Stories to see how Pine Book Publishing has
                        empowered authors <br></br> in their self-publishing journey and stands out
                        among self-book publishers.
                    </p>
                </div>
                <div className='testimonials-wrap grid grid-cols-1 md:grid-cols-3 gap-10'>
                    {videoClient.map((videoClient) => (
                        <Link href={videoClient.src} className="glightbox block">
                            <div className='' key={videoClient.id}>
                                <h2 className="font-bold text-xl text-black" >{videoClient.clientname}</h2>
                                <iframe className='py-4 client-testi-video' height={225} width={400} src={videoClient.src} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                <h4 className='text-black'> <span className='font-bold leading-normal'>Book Title:</span> {videoClient.BookTitle}</h4>
                                <h4 className='text-black'><span className='font-bold leading-normal '>Consultant:</span> {videoClient.Consultant}</h4>
                                <h4 className='text-black'><span className='font-bold leading-normal '>Project Manager: </span>{videoClient.ProjectManager}</h4>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default BrandTesti
