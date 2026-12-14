import React, {ReactNode} from "react";
import { motion } from 'framer-motion';
import HeaderComponent from "@/components/header";
import FooterComponent from "@/components/footer";
import SeasonalDecor from "@/components/seasonal-decor";
import {ACTIVE_SEASON} from "@/constants/season";

const MainLayout = ({children}: { children: ReactNode }) => {
    const seasonClass = ACTIVE_SEASON ? ` theme-${ACTIVE_SEASON}` : '';
    return (
        <div data-rsssl="1" className={`home page-template-default page page-id-64${seasonClass}`}>
            <SeasonalDecor/>
            <HeaderComponent/>
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {children}
            </motion.main>
            <FooterComponent/>
        </div>
    )
}


export default MainLayout
