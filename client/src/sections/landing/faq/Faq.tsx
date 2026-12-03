import {useState} from "react";
import FaqItem from "./FaqItem.tsx";
import SectionHeading from "../../../components/SectionHeading.tsx";
import {FAQ, FAQ_ITEMS, SECTION_ID} from "../../../content/landingContent.ts";

export default function Faq() {
    // One answer open at a time keeps the list short enough to scan; null = all closed.
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    return (
        <section id={SECTION_ID.faq} aria-labelledby="faq-title" className="scroll-mt-20 border-t border-line py-24 lg:py-36">
            <div className="container-page grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.6fr]">
                <SectionHeading eyebrow={FAQ.eyebrow} title={FAQ.title} titleId="faq-title"/>

                <ul className="border-b border-line">
                    {FAQ_ITEMS.map((item, index) => (
                        <FaqItem
                            key={item.question}
                            item={item}
                            open={openIndex === index}
                            onToggle={() => toggle(index)}
                        />
                    ))}
                </ul>
            </div>
        </section>
    );
}
