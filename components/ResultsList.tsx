'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Paper, Typography, List, ListItem, ListItemText, Chip } from '@mui/material';
import { DrawResult } from '@/types';
import styles from './ResultsList.module.css';

interface ResultsListProps {
  results: DrawResult[];
  title: string;
  noResultsText: string;
  winnerLabel: string;
  prizeLabel: string;
}

export default function ResultsList({
  results,
  title,
  noResultsText,
  winnerLabel,
  prizeLabel,
}: ResultsListProps) {
  return (
    <Paper className={styles.container} elevation={0}>
      <Typography variant="h6" className={styles.title}>
        {title}
      </Typography>
      
      {results.length === 0 ? (
        <Typography className={styles.noResults}>
          {noResultsText}
        </Typography>
      ) : (
        <List className={styles.list}>
          <AnimatePresence>
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ListItem className={styles.listItem}>
                  <div className={styles.resultContent}>
                    <Chip
                      label={`#${results.length - index}`}
                      className={styles.indexChip}
                      size="small"
                    />
                    <div className={styles.resultInfo}>
                      <Typography className={styles.winnerName}>
                        {result.participantName}
                      </Typography>
                      <Typography className={styles.prizeNumber}>
                        {prizeLabel} {result.prizeNumber}
                      </Typography>
                    </div>
                  </div>
                </ListItem>
              </motion.div>
            ))}
          </AnimatePresence>
        </List>
      )}
    </Paper>
  );
}
