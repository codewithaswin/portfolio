"use client";

import TransitionEffect from "@/components/TransitionEffect";
import { AnimatePresence } from "framer-motion";

export default function Template({ children }) {
    return (
        <>
            <TransitionEffect />
            {children}
        </>
    );
}
