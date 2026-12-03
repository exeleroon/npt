import Logo from "./Logo.tsx";
import {FOOTER, NAV_LINKS} from "../content/landingContent.ts";

export default function Footer() {
    return (
        <footer className="border-t border-line">
            <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:py-20">
                <div>
                    <Logo className="text-starlight"/>
                    <p className="mt-5 max-w-xs text-sm text-mist">{FOOTER.tagline}</p>
                </div>

                <nav aria-label="Footer">
                    <p className="eyebrow text-dim">{FOOTER.exploreTitle}</p>
                    <ul className="mt-5 space-y-3">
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

                <div>
                    <p className="eyebrow text-dim">{FOOTER.contactTitle}</p>
                    <a
                        href={`mailto:${FOOTER.contactEmail}`}
                        className="mt-5 inline-block text-sm break-all text-mist transition-colors duration-300 hover:text-starlight"
                    >
                        {FOOTER.contactEmail}
                    </a>
                </div>
            </div>

            <div className="border-t border-line">
                <div className="container-page flex flex-col gap-2 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
                    <p>{FOOTER.copyright}</p>
                    <p>{FOOTER.disclaimer}</p>
                </div>
            </div>
        </footer>
    );
}
