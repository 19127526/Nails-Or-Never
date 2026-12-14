import React, {useEffect, useRef, useState} from "react";
import {getDetailAboutUs} from "@/api-client/about-us/AboutUs.api";
import {convertWorkingHourToArray, getTimeAndUnit} from "@/utils/format-working-hour";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailIcon from '@mui/icons-material/Email';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Link from "next/link";
import ScrollToTop from "@/components/scroll-to-top";
import {motion, useInView} from "framer-motion";

const DEFAULT_ADDRESS = '2374 US-9, Malta, NY 12118';
const DEFAULT_TEL = '518-400-1028';
const DEFAULT_EMAIL = 'nailsornever@gmail.com';
const MAPS_LINK = 'https://goo.gl/maps/2Wa838Gd6xxbD75h7';

const QUICK_LINKS = [
    {href: process.env.NEXT_PUBLIC_HOME_ROUTER, text: 'Home'},
    {href: process.env.NEXT_PUBLIC_SERVICES_ROUTER, text: 'Our Services'},
    {href: process.env.NEXT_PUBLIC_GALLERY_ROUTER, text: 'Gallery'},
    {href: process.env.NEXT_PUBLIC_GIFTCARDS_ROUTER, text: 'Gift Cards'},
    {href: process.env.NEXT_PUBLIC_ABOUT_US_ROUTER, text: 'About Us'},
    {href: process.env.NEXT_PUBLIC_CONTACT_ROUTER, text: 'Contact'},
];

// Fades a footer block in once it scrolls into view
const FooterSection: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
    children,
    delay = 0,
    className = ''
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, margin: "-40px"});

    return (
        <motion.div
            ref={ref}
            initial={{opacity: 0, y: 24}}
            animate={isInView ? {opacity: 1, y: 0} : {opacity: 0, y: 24}}
            transition={{duration: 0.6, delay}}
            className={className}
        >
            {children}
        </motion.div>
    );
};

const FooterComponent = () => {
    const [detailAboutUs, setDetailAboutUs] = useState({
        id: undefined,
        name: undefined,
        description: undefined,
        working_hour: undefined,
        tel: undefined,
        email: undefined,
        address: undefined,
        footage: undefined
    })

    useEffect(() => {
        const getDetailAboutUsApi = async () => {
            try {
                const res = await getDetailAboutUs()
                if (res?.data?.aboutUs?.[0]) {
                    setDetailAboutUs(res.data.aboutUs[0])
                }
            } catch (err) {
                console.error('Error fetching footer data:', err)
            }
        }
        getDetailAboutUsApi()
    }, [])

    const tel = detailAboutUs?.tel || DEFAULT_TEL;
    const email = detailAboutUs?.email || DEFAULT_EMAIL;
    const address = detailAboutUs?.address || DEFAULT_ADDRESS;
    const hours = detailAboutUs?.id != undefined ? convertWorkingHourToArray(detailAboutUs?.working_hour) : [];

    return (
        <>
            <ScrollToTop/>
            <a className="btn-phone" href={`tel:${tel}`} rel="nofollow" aria-label="Call Nails Or Never">
                <div className="phone-group phone-green phone-show">
                    <div className="phone-ph-circle"></div>
                    <div className="phone-ph-circle-fill"></div>
                    <div className="phone-ph-img-circle"></div>
                </div>
            </a>
            <footer id="footer" className="footer site-footer">
                <div className="footer-main">
                    <div className="container-lg">
                        <div className="row gy-5 gx-lg-5">
                            {/* Brand */}
                            <FooterSection delay={0.05} className="col-12 col-md-6 col-lg-4">
                                <Link href={process.env.NEXT_PUBLIC_HOME_ROUTER as string} className="footer-brand"
                                      aria-label="Nails Or Never - Home page">
                                    Nails Or Never
                                </Link>
                                <p className="footer-tagline">
                                    Professional nail care in Malta, NY. Manicures, pedicures, dipping,
                                    gel and nail art by a friendly, experienced team.
                                </p>
                                <Link href={process.env.NEXT_PUBLIC_BOOKING_URL as string} target="_blank"
                                      className="button footer-cta">
                                    <CalendarMonthIcon sx={{fontSize: 18}}/>
                                    <span>Book an Appointment</span>
                                </Link>
                                <ul className="list-social" aria-label="Social media">
                                    <li>
                                        <a target="_blank" rel="noopener noreferrer"
                                           href="https://www.facebook.com/profile.php?id=61577140933315"
                                           aria-label="Facebook">
                                            <FacebookIcon sx={{fontSize: 20}}/>
                                        </a>
                                    </li>
                                    <li>
                                        <a target="_blank" rel="noopener noreferrer"
                                           href="https://www.instagram.com/nailsorneverny"
                                           aria-label="Instagram">
                                            <InstagramIcon sx={{fontSize: 20}}/>
                                        </a>
                                    </li>
                                </ul>
                            </FooterSection>

                            {/* Quick links */}
                            <FooterSection delay={0.15} className="col-5 col-md-6 col-lg-2">
                                <h3 className="footer-col-title">Explore</h3>
                                <ul className="footer-links">
                                    {QUICK_LINKS.map((link) => (
                                        <li key={link.text}>
                                            <Link href={link.href as string} replace
                                                  aria-label={`Navigate to ${link.text} page`}>
                                                {link.text}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </FooterSection>

                            {/* Opening hours */}
                            <FooterSection delay={0.25} className="col-7 col-md-6 col-lg-3">
                                <h3 className="footer-col-title">Opening Hours</h3>
                                <ul className="footer-hours">
                                    {hours?.map((item, idx) => (
                                        <li key={idx}>
                                            <span className="footer-hours__day">{item?.date}</span>
                                            <span className="footer-hours__time">
                                                {getTimeAndUnit(item?.time?.start)} – {getTimeAndUnit(item?.time?.end)}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </FooterSection>

                            {/* Contact */}
                            <FooterSection delay={0.35} className="col-12 col-md-6 col-lg-3">
                                <h3 className="footer-col-title">Contact</h3>
                                <ul className="footer-contact">
                                    <li>
                                        <LocationOnIcon className="footer-contact__icon"/>
                                        <a target="_blank" rel="noopener noreferrer" href={MAPS_LINK}>{address}</a>
                                    </li>
                                    <li>
                                        <LocalPhoneIcon className="footer-contact__icon"/>
                                        <a href={`tel:${tel}`}>{tel}</a>
                                    </li>
                                    <li>
                                        <EmailIcon className="footer-contact__icon"/>
                                        <a href={`mailto:${email}`}>{email}</a>
                                    </li>
                                </ul>
                            </FooterSection>

                            {/* Map */}
                            <FooterSection delay={0.2} className="col-12">
                                <div className="footer-map">
                                    <iframe
                                        title="Nails Or Never location map"
                                        src="https://www.google.com/maps/embed/v1/place?q=2374+US-9,+Mechanicville,+NY+12118,+Hoa+Kỳ&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </FooterSection>
                        </div>
                    </div>
                </div>

                <div className="footer-absolute">
                    <div className="container-lg">
                        <div className="footer-bottom">
                            <span>
                                © {new Date().getFullYear()} <strong>Nails or Never</strong>. All rights reserved.
                            </span>
                            <span>
                                Designed by{' '}
                                <a target="_blank" href="mailto:phamtienquan2001@gmail.com">
                                    <strong>NAILS OR NEVER &amp; WEB DESIGN</strong>
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default FooterComponent
