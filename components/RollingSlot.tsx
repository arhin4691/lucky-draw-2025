"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paper, Typography } from "@mui/material";
import styles from "./RollingSlot.module.css";

interface RollingSlotProps {
  items: string[];
  isRolling: boolean;
  result: string | null;
  label: string;
}

export default function RollingSlot({
  items,
  isRolling,
  result,
  label,
}: RollingSlotProps) {
  const [displayItems, setDisplayItems] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRolling && items.length > 0) {
      // Start rolling animation with shuffled extended list for visual effect
      const extendedItems = [...items, ...items, ...items]; // Triple the list for smooth rolling
      let index = 0;
      intervalRef.current = setInterval(() => {
        index = (index + 1) % extendedItems.length;
        setCurrentIndex(index);

        // Create array with current, previous, and next items
        const prevIndex =
          (index - 1 + extendedItems.length) % extendedItems.length;
        const nextIndex = (index + 1) % extendedItems.length;
        setDisplayItems([
          extendedItems[prevIndex],
          extendedItems[index],
          extendedItems[nextIndex],
        ]);
      }, 80);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    } else if (!isRolling && result) {
      // Stop rolling and show result - always display result in center
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Always use empty strings for prev/next to keep focus on result
      setDisplayItems(["", result, ""]);
      setCurrentIndex(-1); // Reset index to indicate stopped state
    } else if (!isRolling && !result && items.length > 0) {
      // Initial state
      const prevItem = items.length > 1 ? items[items.length - 1] : "";
      const nextItem = items.length > 1 ? items[1] : "";
      setDisplayItems([prevItem, items[0] || "", nextItem]);
    }
  }, [isRolling, result, items]);

  return (
    <>
      <Paper className={styles.container} elevation={0}>
        {/* <Typography variant="h6" className={styles.label}>
          {label}
        </Typography> */}

        <div className={styles.slotWindow}>
          <AnimatePresence mode="wait">
            {displayItems.length > 0 && (
              <motion.div
                key={isRolling ? currentIndex : result || "static"}
                className={styles.itemsContainer}
                initial={isRolling ? { y: -120 } : false}
                animate={{ y: 0 }}
                transition={{
                  duration: isRolling ? 0.08 : 0.5,
                  ease: isRolling ? "linear" : "easeOut",
                }}
              >
                {/* Previous item (faded) */}
                <div className={`${styles.slotItem} ${styles.prevItem}`}>
                  {displayItems[0]}
                </div>

                {/* Current item */}
                <motion.div
                  className={`${styles.slotItem} ${styles.currentItem}`}
                  animate={isRolling ? {} : { scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  {displayItems[1]}
                </motion.div>

                {/* Next item (faded) */}
                <div className={`${styles.slotItem} ${styles.nextItem}`}>
                  {displayItems[2]}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Paper>
    </>
  );
}
