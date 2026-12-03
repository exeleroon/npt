import React, {useEffect, useRef} from "react";
import {AnimatePresence, motion} from "motion/react";
import Button from "./Button.tsx";
import Icon from "./Icon.tsx";
import {EASE_OUT_EXPO, ROUTES} from "./Global_var.ts";
import {useBodyScrollLock} from "../hooks/useBodyScrollLock.ts";
import {INavLink} from "../content/landingContent.ts";

interface MobileMenuProps {
    open: boolean;
    links: INavLink[];
    ctaLabel: string;
    onClose: () => void;
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])';

export default function MobileMenu({open, links, ctaLabel, onClose}: MobileMenuProps) {
    const panelRef = useRef<HTMLDivElement>(null);

    useBodyScrollLock(open);

    // Move focus into the dialog when it opens, so keyboard and screen-reader users land inside it.
    useEffect(() => {
        if (open) {
            panelRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();
        }
    }, [open]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Escape') {
            onClose();
            return;
        }

        if (event.key !== 'Tab' || !panelRef.current) return;

        // Focus trap: Tab on the last control wraps to the first, Shift+Tab on the first to the last.
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    ref={panelRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Site navigation"
                    onKeyDown={handleKeyDown}
                    className="fixed inset-0 z-50 flex flex-col bg-void/95 backdrop-blur-xl lg:hidden"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.3}}
                >
                    <div className="container-page flex h-20 items-center justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close menu"
                            className="-mr-2 grid size-11 place-items-center rounded-full text-starlight"
                        >
                            <Icon name="close" size={24}/>
                        </button>
                    </div>

                    <nav aria-label="Primary" className="container-page flex flex-1 flex-col justify-center">
                        <ul className="space-y-2">
                            {links.map((link, index) => (
                                <motion.li
                                    key={link.sectionId}
                                    initial={{opacity: 0, y: 24}}
                                    animate={{opacity: 1, y: 0}}
                                    transition={{duration: 0.7, delay: 0.06 * index, ease: EASE_OUT_EXPO}}
                                >
                                    <a
                                        href={`#${link.sectionId}`}
                                        onClick={onClose}
                                        className="block py-2 font-display text-5xl font-light text-starlight"
                                    >
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </nav>

                    <div className="container-page pb-10">
                        <Button to={ROUTES.reserve} size="lg" className="w-full">{ctaLabel}</Button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
