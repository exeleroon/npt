import {useRef, useState} from "react";
import {useMotionValueEvent, useScroll} from "motion/react";
import Button from "./Button.tsx";
import Icon from "./Icon.tsx";
import Logo from "./Logo.tsx";
import MobileMenu from "./MobileMenu.tsx";
import {ROUTES} from "./Global_var.ts";
import {HERO, NAV_LINKS} from "../content/landingContent.ts";

interface HeaderProps {
    /** 'landing' — section links and the reserve CTA; 'minimal' — logo and a way back, for the reservation flow. */
    variant?: 'landing' | 'minimal';
}

// Past this scroll offset the header gets a backdrop so it stays readable over content.
const SCROLLED_OFFSET_PX = 24;

export default function Header({variant = 'landing'}: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const {scrollY} = useScroll();

    // Only flips state when the threshold is crossed, so scrolling does not re-render the header every frame.
    useMotionValueEvent(scrollY, 'change', (offset) => {
        setScrolled(offset > SCROLLED_OFFSET_PX);
    });

    const closeMenu = () => {
        setMenuOpen(false);
        // Hand focus back to the control that opened the dialog.
        menuButtonRef.current?.focus();
    };

    const surfaceClass = scrolled
        ? 'border-line bg-void/70 backdrop-blur-xl'
        : 'border-transparent bg-transparent';

    return (
        <>
            <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${surfaceClass}`}>
                <div className="container-page flex h-20 items-center justify-between gap-6">
                    <Logo className="text-starlight"/>

                    {variant === 'landing' ? (
                        <>
                            <nav aria-label="Primary" className="hidden lg:block">
                                <ul className="flex items-center gap-9">
                                    {NAV_LINKS.map((link) => (
                                        <li key={link.sectionId}>
                                            <a
                                                href={`#${link.sectionId}`}
                                                className="text-sm text-mist transition-colors duration-300 hover:text-starlight"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <div className="flex items-center gap-2">
                                {/* Below sm the hero already shows the same CTA right under the header. */}
                                <div className="hidden sm:block">
                                    <Button to={ROUTES.reserve}>{HERO.primaryCta}</Button>
                                </div>
                                <button
                                    ref={menuButtonRef}
                                    type="button"
                                    onClick={() => setMenuOpen(true)}
                                    aria-label="Open menu"
                                    aria-expanded={menuOpen}
                                    className="-mr-2 grid size-11 place-items-center rounded-full text-starlight lg:hidden"
                                >
                                    <Icon name="menu" size={24}/>
                                </button>
                            </div>
                        </>
                    ) : (
                        <Button to={ROUTES.home} variant="ghost" className="-mr-4">
                            <Icon name="arrowLeft" size={18}/>
                            Back to the station
                        </Button>
                    )}
                </div>
            </header>

            {/* A sibling of the header, not a child: once scrolled the header gets backdrop-filter,
                which makes it the containing block for position:fixed descendants — the full-screen
                menu would be clipped to the header's 80 px. */}
            {variant === 'landing' && (
                <MobileMenu open={menuOpen} links={NAV_LINKS} ctaLabel={HERO.primaryCta} onClose={closeMenu}/>
            )}
        </>
    );
}
