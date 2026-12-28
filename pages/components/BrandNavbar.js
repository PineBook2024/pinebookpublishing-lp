import { openExpertChat } from "../../components/OfferActionButtons";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { faArrowRight, faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function BrandNavbar({ offerStyle = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const [serviceDropdown, setServiceDropdown] = useState(false);
    const [hoveredService, setHoveredService] = useState(1);
    const dropdownRef = useRef(null);


    const services = [
        { name: 'Book Publishing', href: '/book-publishing', icon: '/brand-img/service-icon6.png', image: '/brand-img/service-img6.webp', desc: 'Bringing your story to the shelves and screens of the world.' },
        { name: 'Book Editing', href: '/book-editing', icon: '/brand-img/service-icon1.png', image: '/brand-img/service-img1.webp', desc: 'We turn your drafts into masterpieces.' },
        { name: 'Proofreading', href: '/proofreading', icon: '/brand-img/service-icon2.png', image: '/brand-img/service-img2.webp', desc: 'Catching every typo, ensuring perfection.' },
        { name: 'Book Formatting', href: '/book-formatting', icon: '/brand-img/service-icon3.png', image: '/brand-img/service-img3.webp', desc: 'Giving your words the perfect structure.' },
        { name: 'Typesetting & Layout', href: '/typesetting-layout-adjustment', icon: '/brand-img/service-icon4.png', image: '/brand-img/service-img4.webp', desc: 'Aligning your content with professional precision.' },
        { name: 'Audio Book', href: '/audio-book', icon: '/brand-img/Audiobook.png', image: '/brand-img/Audiobook.webp', desc: 'Turn your written words into lively audio experiences.' },
        { name: 'Print On Demand', href: '/print-on-demand', icon: '/brand-img/Printing Icon.png', image: '/brand-img/Print on Demand.jpg', desc: 'Streamline your book printing process with our expert Print-On-Demand Services' },
        { name: 'Document Processing', href: '/document-processing', icon: '/brand-img/Document Processing-icon.png', image: '/brand-img/service-img6.webp', desc: 'Simplify your workflows with expert document processing.' },
        { name: 'ISBN & Barcode', href: '/isbn-and-barcode', icon: '/brand-img/ISBN Barcode.png', image: '/brand-img/service-img6.webp', desc: "Secure your book's identity with our ISBN registration services." },
        { name: 'Merchandising', href: '/merchandising', icon: '/brand-img/merchandise-icon.png', image: '/brand-img/service-img6.webp', desc: "Make your personal and business accessories standout with custom merchandizing services." },
        { name: 'Book Marketing', href: '/book-marketing', icon: '/brand-img/merchandise-icon.png', image: '/brand-img/service-img6.webp', desc: "Boost your book’s reach and visibility with our targeted marketing strategies." },
        { name: "Children's Book Illustration", href: '/childrens-book-illustration', icon: '/brand-img/merchandise-icon.png', image: '/brand-img/service-img6.webp', desc: "Bring your children’s stories to life with engaging and colorful illustrations." },
        { name: 'Book Illustration Services', href: '/book-illustration-services', icon: '/brand-img/merchandise-icon.png', image: '/brand-img/service-img6.webp', desc: "Enhance your book’s visual appeal with professional illustration designs." },
        { name: 'Book Translation', href: '/book-translation', icon: '/brand-img/merchandise-icon.png', image: '/brand-img/service-img6.webp', desc: "Expand your global reach with expert translation in multiple languages." },
    ];

    // Function to handle the service dropdown toggle
    const toggleServiceDropdown = () => {
        setServiceDropdown(!serviceDropdown);
    };

    const openServiceDropdown = () => {
        setServiceDropdown(true);
    };

    const closeServiceDropdown = () => {
        setServiceDropdown(false);
        setHoveredService(null);
    };

    useEffect(() => {
        if (isOpen) {
            document.body.classList.add('mobile-nav-open');
            document.body.style.overflow = 'hidden';
        } else {
            document.body.classList.remove('mobile-nav-open');
            document.body.style.overflow = '';
        }

        return () => {
            document.body.classList.remove('mobile-nav-open');
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleScroll = () => {
            const navbar = document.getElementById('navbar');
            if (navbar) {
                if (window.pageYOffset > navbar.offsetTop) {
                    navbar.classList.add('fixed-top');
                } else {
                    navbar.classList.remove('fixed-top');
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                closeServiceDropdown();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [dropdownRef]);

    const handleOpenChat = () => {
        window.Tawk_API?.maximize?.();
    };

    return (
        <>
            {/* Apne nav items */}
            {/* <div id="google_translate_element" style={{ display: "inline-block" }}></div> */}

            <header id="navbar" className="brand-navbar bg-transparent z-50">
                <div className="brand-navbar-inner">
                    <div className="brand-navbar-logo-slot">
                        <Link href="/" className="text-xl font-bold text-white">
                            <Image src={offerStyle ? '/brand-img/christmas-logo-PBP.gif' : '/brand-img/christmas-logo.gif'} className="nav-logo" width={310} height={104} alt="Pine Book Publishing" priority />
                        </Link>
                    </div>
                    <div className="brand-navbar-toggle md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white hover:text-gray-300 focus:outline-none focus:text-gray-300"
                            aria-label="Toggle navigation"
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                                )}
                            </svg>
                        </button>
                    </div>
                    <nav className={`${isOpen ? 'block' : 'hidden'} brand-navbar-menu fixed flex flex-col bg-gray-900 text-center items-center py-8 space-y-6 font-semibold w-full top-16 bottom-0 left-0 right-0 overflow-y-auto z-40 md:top-0 md:bottom-auto md:left-auto md:right-auto md:h-auto md:overflow-visible md:z-auto md:space-y-0 md:flex md:flex-row md:relative md:bg-transparent md:mt-0 md:py-0 md:w-auto md:block`}>
                        <ul className="brand-navbar-list md:flex items-center">
                            <li className='mb-3 md:mb-0'><Link href="/" onClick={(e) => { e.preventDefault(); window.location.href = "/"; }} className="text-white hover:text-gray-300">Home</Link></li>
                            <li className='mb-3 md:mb-0'><Link href="/about" onClick={(e) => { e.preventDefault(); window.location.href = "/about"; }} className="text-white hover:text-gray-300">About Us</Link></li>
                            {/* <li className='mb-3 md:mb-0'><Link href="/services" onClick={(e) => { e.preventDefault(); window.location.href = "/services"; }} className="text-white hover:text-gray-300">Services</Link></li> */}
                            <li
                                className="services-nav-item mb-3 md:mb-0"
                                // onMouseEnter={openServiceDropdown}
                                // onMouseLeave={closeServiceDropdown}
                                ref={dropdownRef}
                            // className="relative"
                            >
                                <div className='flex items-center justify-center gap-2'>
                                    <Link href="/services" onClick={(e) => { e.preventDefault(); window.location.href = "/services"; }} className="cursor-pointer text-white hover:text-gray-300 flex items-center gap-2">
                                        Services
                                    </Link>
                                    <button type="button" className="service-dropdown-toggle" aria-label="Toggle services menu" aria-expanded={serviceDropdown} aria-controls="navbar-services-menu" onClick={toggleServiceDropdown}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                                    </button>
                                </div>

                                {serviceDropdown && (
                                    <div id="navbar-services-menu" onKeyDown={event => { if (event.key === "Escape") closeServiceDropdown(); }} className="absolute mt-1 bg-white text-black rounded shadow-lg brand-custom-dropdown-menu flex justify-around">
                                        <ul className="py-1 text-start px-4 py-4">
                                            {services.map((service, index) => (
                                                <li
                                                    key={index}
                                                    className='mb-3 flex items-center py-4'
                                                    onMouseEnter={() => setHoveredService(index)}
                                                    onMouseLeave={() => setHoveredService(null)}
                                                >
                                                    <Link href={service.href} className='flex items-center w-full' onClick={(e) => { e.preventDefault(); window.location.href = service.href; }}>
                                                        {typeof service.icon === 'string' ? (
                                                            <Image src={service.icon} className="me-3" width={16} height={16} alt={service.name} />
                                                        ) : (
                                                            <FontAwesomeIcon icon={service.icon} className="me-3" width={12} />
                                                        )}
                                                        <div>
                                                            <h3>{service.name}</h3>
                                                            <p>{service.desc}</p>
                                                        </div>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className='p-5 hidden md:block lg:block'>
                                            <h2 className='my-4 text-start'>OUR EXPERTS</h2>

                                            <div className="grid grid-cols-3 gap-y-6 gap-x-6 text-center">
                                                {/* <div className="w-full flex flex-col items-center">
                                                    <Image src={"/brand-img/Kenneth Snyder.webp"} width={70} height={70} className="mb-2" />
                                                    <h3 className="text-black text-sm font-poppins uppercase">Kenneth Snyder</h3>
                                                </div> */}
                                                {/* <div className="w-full flex flex-col items-center">
                                                    <Image src={"/brand-img/Emily Jones.webp"} width={70} height={70} className="mb-2" />
                                                    <h3 className="text-black text-sm font-poppins uppercase">Emily Jones</h3>
                                                </div> */}
                                                <div className="w-full flex flex-col items-center">
                                                    <Image src={"/brand-img/Steve Hayes.webp"} width={70} height={70} className="mb-2" />
                                                    <h3 className="text-black text-sm font-poppins uppercase">Steve Hayes</h3>
                                                </div>
                                                <div className="w-full flex flex-col items-center">
                                                    <Image src={"/brand-img/Rex Brown.webp"} width={70} height={70} className="mb-2" />
                                                    <h3 className="text-black text-sm font-poppins uppercase">Rex Brown</h3>
                                                </div>
                                                <div className="w-full flex flex-col items-center">
                                                    <Image src={"/brand-img/Lia Sinclair.webp"} width={70} height={70} className="mb-2" />
                                                    <h3 className="text-black text-sm font-poppins uppercase">Lia Sinclair</h3>
                                                </div>
                                                <div className="w-full flex flex-col items-center">
                                                    <Image src={"/brand-img/Jerome Preston.webp"} width={70} height={70} className="mb-2" />
                                                    <h3 className="text-black text-sm font-poppins uppercase">Jerome Preston</h3>
                                                </div>
                                            </div>

                                            <div className='mt-6'>
                                                <h2 className='text-start'>TALK TO AN EXPERTS NOW!</h2>
                                                <p className='mb-3 text-start pt-4'>
                                                    Ready to bring your book to life? Schedule a call with one of our experts now to unlock your book's potential. Your customized solution awaits—don't miss out!
                                                </p>
                                                <Link href={'javascript:;'} className="main-button font-poppins mb-5 uppercase" onClick={event => { event.preventDefault(); closeServiceDropdown(); openExpertChat(); }}>
                                                    schedule a call
                                                </Link>
                                            </div>
                                        </div>

                                        {/* <div className="flex-shrink-0">
                                            {hoveredService !== null && (
                                                <Image
                                                    src={services[hoveredService].image}
                                                    alt={services[hoveredService].name}
                                                    className='h-full w-full object-cover nav-link-hover-img rounded shadow-lg'
                                                    width={160}
                                                    height={160}
                                                />
                                            )}
                                        </div> */}
                                    </div>
                                )}
                            </li>
                            <li className='mb-3 md:mb-0'><Link href="/packages" onClick={(e) => { e.preventDefault(); window.location.href = "/testimonials"; }} className="text-white hover:text-gray-300">Testimonials</Link></li>
                            <li className='mb-3 md:mb-0'><Link href="/packages" onClick={(e) => { e.preventDefault(); window.location.href = "/packages"; }} className="text-white hover:text-gray-300">Packages</Link></li>
                            <li className='mb-3 md:mb-0'><Link href="/portfolio" onClick={(e) => { e.preventDefault(); window.location.href = "/portfolio"; }} className="text-white hover:text-gray-300">Portfolio</Link></li>
                            <li className='mb-3 md:mb-0'><Link href="/case-studies" onClick={(e) => { e.preventDefault(); window.location.href = "/case-studies"; }} className="text-white hover:text-gray-300">Case Studies</Link></li>
                            <li className='mb-3 md:mb-0'><Link href="/blog" onClick={(e) => { e.preventDefault(); window.location.href = "/blog"; }} className="text-white hover:text-gray-300">Blog</Link></li>
                            <li className='mb-3 md:mb-0'><Link href="/contact-us" onClick={(e) => { e.preventDefault(); window.location.href = "/contact-us"; }} className="text-white hover:text-gray-300">Contact</Link></li>
                            <li><Link href={'javascript:;'} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 brand-nav-btn font-poppins text-sm" onClick={handleOpenChat}>Talk to an Expert</Link></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    );
}
