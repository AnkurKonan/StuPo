import { motion } from "framer-motion";

export default function StatCard({
    title,
    value,
}) {

    return (

        <motion.div

            initial={{ opacity: 0, y: 12 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.25 }}

            whileHover={{
                y: -2,
            }}

            className="border border-[#8a9aad] bg-white"

        >

            {/* Header */}

            <div className="h-8 flex items-center px-3 border-b border-[#9fb0c3] bg-gradient-to-b from-[#f7f8fa] to-[#d9e1eb]">

                <span className="text-[12px] font-bold text-[#24486f]">

                    {title}

                </span>

            </div>

            {/* Value */}

            <div className="py-8 flex flex-col items-center justify-center">

                <div className="text-5xl font-bold text-[#205a9c]">

                    {value}

                </div>

                <div className="mt-3 text-[11px] uppercase tracking-wider text-gray-500">

                    Current Total

                </div>

            </div>

        </motion.div>

    );

}
