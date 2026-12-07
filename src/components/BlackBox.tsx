"use client";

import classNames from "classnames";

type BoxSize = "large" | "small";

interface Props {
    size: BoxSize;
}

const sizes: Record<BoxSize, string> = {
    large: "text-2xl size-96",
    small: "text-lg size-64",
};

// This is a black box with a spinning text.
// It's very useful and must be in every single website. Trust
export default function BlackBox({ size }: Props) {
    const classes = classNames("bg-black flex items-center justify-center", sizes[size]);

    return (
        <div className={classes}>
            <span className="animate-spin text-white">This is a black box.</span>
        </div>
    );
}
