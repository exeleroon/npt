import {useId} from "react";
import {AnimatePresence, motion} from "motion/react";
import Icon from "../../../components/Icon.tsx";
import {EASE_OUT_EXPO} from "../../../components/Global_var.ts";
import {IFaqItem} from "../../../content/landingContent.ts";

interface FaqItemProps {
    item: IFaqItem;
    open: boolean;
    onToggle: () => void;
}

/** One disclosure row: a real <button> with aria-expanded, controlling a labelled region. */
export default function FaqItem({item, open, onToggle}: FaqItemProps) {
    const id = useId();
    const buttonId = `${id}-button`;
    const panelId = `${id}-panel`;

    return (
        <li className="border-t border-line">
            <h3>
                <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={onToggle}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-sans text-lg font-normal tracking-normal text-starlight sm:text-xl"
                >
                    {item.question}
                    <Icon
                        name="plus"
                        className={`text-dawn transition-transform duration-500 ease-out-expo ${open ? 'rotate-45' : ''}`}
                    />
                </button>
            </h3>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="overflow-hidden"
                        initial={{height: 0, opacity: 0}}
                        animate={{height: 'auto', opacity: 1}}
                        exit={{height: 0, opacity: 0}}
                        transition={{duration: 0.5, ease: EASE_OUT_EXPO}}
                    >
                        <p className="max-w-2xl pb-7 text-mist">{item.answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </li>
    );
}
