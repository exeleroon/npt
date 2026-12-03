import {useEffect} from "react";
import Header from "../../components/Header.tsx";
import Footer from "../../components/Footer.tsx";
import Hero from "./hero/Hero.tsx";
import Journey from "./journey/Journey.tsx";
import OrbitSection from "./orbit/OrbitSection.tsx";
import Station from "./station/Station.tsx";
import Tiers from "./tiers/Tiers.tsx";
import Faq from "./faq/Faq.tsx";
import ClosingCta from "./ClosingCta.tsx";
import HealthService from "../../services/HealthService.ts";

export default function Landing() {
    // A sleeping backend takes a while to wake up; start that now, not when the guest submits the form.
    useEffect(() => {
        HealthService.warmUp();
    }, []);

    return (
        <>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-starlight focus:px-5 focus:py-3 focus:text-sm focus:text-void"
            >
                Skip to content
            </a>

            <Header/>

            <main id="main">
                <Hero/>
                <Journey/>
                <OrbitSection/>
                <Station/>
                <Tiers/>
                <Faq/>
                <ClosingCta/>
            </main>

            <Footer/>
        </>
    );
}
