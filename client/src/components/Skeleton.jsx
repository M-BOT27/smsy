import React from 'react';
import clsx from 'clsx';

const Skeleton = ({ className, variant = "text" }) => {
    const baseClasses = "animate-pulse bg-surface-lighter rounded";

    const variants = {
        text: "h-4 w-full",
        circular: "rounded-full",
        rectangular: "h-full w-full",
        card: "h-64 w-full rounded-2xl"
    };

    return (
        <div className={clsx(baseClasses, variants[variant], className)} />
    );
};

export default Skeleton;
