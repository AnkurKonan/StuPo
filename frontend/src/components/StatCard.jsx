import { motion } from "framer-motion";

export default function StatCard({
    title,
    value,
    color,
}) {

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            whileHover={{ scale: 1.03 }}

            className={`rounded-2xl p-6 shadow-lg ${color}`}

        >

            <h3 className="text-lg opacity-80">

                {title}

            </h3>

            <h1 className="text-5xl font-bold mt-4">

                {value}

            </h1>

        </motion.div>

    );

}
