
"use client"

// import types
import { usePathname } from "next/navigation";
import type { FC } from "react";

// import modules
import { useEffect } from "react";

// TS types
type Props = {

}


// main component
const StartScroll : FC<Props> = ({}) => {
    const pathname = usePathname();

    useEffect(() => {
        const container = document.getElementById("scroll-container");
        if (!container) return;

        container.scrollTo(0, 0);

        setTimeout(() => container.scrollTo(0, 0), 0);
    }, [pathname]);
    return null;
}

// export modules
export default StartScroll;