import { motion } from "framer-motion";
import logo from "@/assets/images/signature.svg"; // Make sure this path is correct

const Preloader = () => {
    // Animation for the container to fade out
    const slideUp = {
        initial: {
            y: 0,
        },
        exit: {
            y: "-100vh",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
        },
    };

    // Animation for the logo to pulse and fade
    const pulse = {
        initial: {
            opacity: 1,
            scale: 1,
        },
        animate: {
            opacity: [1, 0.8, 1],
            scale: [1, 1.05, 1],
            transition: {
                duration: 1.5,
                ease: "easeInOut",
                repeat: Infinity,
            },
        },
        exit: {
            opacity: 0,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    };

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-white"
            variants={slideUp}
            initial="initial"
            exit="exit"
        >
            <motion.img
                src={logo}
                alt="Signature Logo"
                className="h-32 w-auto sm:h-52"
                variants={pulse}
                initial="initial"
                animate="animate"
                exit="exit"
            />
        </motion.div>
    );
};

export default Preloader;