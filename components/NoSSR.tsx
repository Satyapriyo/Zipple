"use client";

import { useLayoutEffect, useState, ReactNode } from "react";

interface NoSSRProps {
    children: ReactNode;
    fallback?: ReactNode;
}

const useIsMounted = () => {
    const [mounted, setMounted] = useState(false);

    useLayoutEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    return mounted;
};

export default function NoSSR({ children, fallback }: NoSSRProps) {
    const mounted = useIsMounted();

    if (!mounted) {
        return fallback || null;
    }

    return <>{children}</>;
}
