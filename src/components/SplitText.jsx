import { Fragment } from 'react'

/**
 * Splits text into words (data-word) or masked characters (data-char) so GSAP
 * can animate them. Rendered by React, so no plugin is needed.
 */
export default function SplitText({
    text,
    by = 'char',
    className = '',
    accents = [],
    accentClass = 'text-[#8C5A3C]',
    charProps = {},
}) {
    const words = text.split(' ')

    return (
        <span className={className}>
            <span className="sr-only">{text}</span>
            {words.map((word, wi) => (
                <Fragment key={wi}>
                    {wi > 0 && ' '}
                    {by === 'char' ? (
                        <span aria-hidden="true" className="inline-block whitespace-nowrap">
                            {[...word].map((c, ci) => (
                                <span
                                    key={ci}
                                    className="-mx-[0.04em] -my-[0.12em] inline-block overflow-hidden px-[0.04em] py-[0.12em] align-bottom"
                                >
                                    <span data-char className="inline-block will-change-transform" {...charProps}>
                                        {c}
                                    </span>
                                </span>
                            ))}
                        </span>
                    ) : (
                        <span
                            aria-hidden="true"
                            data-word
                            className={`inline-block ${accents.includes(word) ? accentClass : ''}`}
                        >
                            {word}
                        </span>
                    )}
                </Fragment>
            ))}
        </span>
    )
}
