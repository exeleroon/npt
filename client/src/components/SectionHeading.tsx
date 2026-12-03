import Reveal from "./Reveal.tsx";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    lead?: string;
    /** id for the <h2>, so the section can point at it with aria-labelledby. */
    titleId?: string;
    align?: 'left' | 'center';
    className?: string;
}

export default function SectionHeading({eyebrow, title, lead, titleId, align = 'left', className = ''}: SectionHeadingProps) {
    const alignClass = align === 'center' ? 'mx-auto text-center' : '';

    return (
        <div className={`max-w-3xl ${alignClass} ${className}`}>
            <Reveal>
                <p className="eyebrow text-dawn">{eyebrow}</p>
            </Reveal>
            <Reveal delay={0.08}>
                <h2 id={titleId} className="mt-5 text-[clamp(2.25rem,5vw,4.25rem)]">{title}</h2>
            </Reveal>
            {lead && (
                <Reveal delay={0.16}>
                    <p className={`mt-6 max-w-2xl text-lg text-mist ${align === 'center' ? 'mx-auto' : ''}`}>{lead}</p>
                </Reveal>
            )}
        </div>
    );
}
